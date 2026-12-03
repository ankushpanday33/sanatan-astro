import { NativeModules } from 'react-native';
import {
  CFDropCheckoutPayment,
  CFEnvironment,
  CFPaymentComponentBuilder,
  CFPaymentModes,
  CFSession,
  CFThemeBuilder,
} from 'cashfree-pg-api-contract';
import { CFErrorResponse, CFPaymentGatewayService } from 'react-native-cashfree-pg-sdk';
import { colors } from '../theme/tokens';

export interface CashfreeOrderRequest {
  orderId: string;
  title: string;
  amount: number;
  customerId?: string;
  customerPhone?: string;
}

export interface CashfreeCheckoutResult {
  status: 'success' | 'failed' | 'fallback_sandbox';
  orderId: string;
  message?: string;
}

const BACKEND_URL = process.env.EXPO_PUBLIC_CASHFREE_BACKEND_URL?.trim();

function hasNativeCashfreeModule(): boolean {
  return Boolean(NativeModules?.CashfreePgApi || NativeModules?.CFPaymentGatewayService);
}

/**
 * Starts a Cashfree PG Drop Checkout session via `react-native-cashfree-pg-sdk`.
 *
 * Requires a backend endpoint (`EXPO_PUBLIC_CASHFREE_BACKEND_URL/api/cashfree/create-order`)
 * returning `{ orderId, paymentSessionId, environment }` and a native dev/production build.
 * When running in Expo Go or without a backend URL, returns `fallback_sandbox` so the UI
 * can present the Cashfree Sandbox Checkout sheet cleanly.
 */
export async function startCashfreePayment(
  req: CashfreeOrderRequest
): Promise<CashfreeCheckoutResult> {
  if (!BACKEND_URL || !hasNativeCashfreeModule()) {
    return { status: 'fallback_sandbox', orderId: req.orderId };
  }

  try {
    const res = await fetch(`${BACKEND_URL}/api/cashfree/create-order`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        orderId: req.orderId,
        amount: req.amount,
        customerId: req.customerId ?? 'sanatan-user-01',
        customerPhone: req.customerPhone ?? '9999999999',
        orderNote: req.title,
      }),
    });

    if (!res.ok) {
      throw new Error(`Order creation failed (${res.status})`);
    }

    const data = (await res.json()) as {
      orderId: string;
      paymentSessionId: string;
      environment?: 'SANDBOX' | 'PRODUCTION';
    };

    const env =
      data.environment === 'PRODUCTION'
        ? CFEnvironment.PRODUCTION
        : CFEnvironment.SANDBOX;

    const session = new CFSession(data.paymentSessionId, data.orderId, env);
    const paymentModes = new CFPaymentComponentBuilder()
      .add(CFPaymentModes.UPI)
      .add(CFPaymentModes.CARD)
      .add(CFPaymentModes.NB)
      .add(CFPaymentModes.WALLET)
      .build();

    const theme = new CFThemeBuilder()
      .setNavigationBarBackgroundColor(colors.primary)
      .setNavigationBarTextColor(colors.inkInverse)
      .setButtonBackgroundColor(colors.primary)
      .setButtonTextColor(colors.inkInverse)
      .setPrimaryTextColor(colors.ink)
      .setSecondaryTextColor(colors.inkMuted)
      .setBackgroundColor(colors.surface)
      .build();

    const dropPayment = new CFDropCheckoutPayment(session, paymentModes, theme);

    return await new Promise<CashfreeCheckoutResult>((resolve) => {
      CFPaymentGatewayService.setCallback({
        onVerify: async (verifiedOrderId: string) => {
          CFPaymentGatewayService.removeCallback();
          try {
            const verifyRes = await fetch(
              `${BACKEND_URL}/api/cashfree/verify-order/${encodeURIComponent(verifiedOrderId)}`
            );
            const verifyData = (await verifyRes.json()) as { paid?: boolean };
            if (verifyRes.ok && verifyData.paid) {
              resolve({ status: 'success', orderId: verifiedOrderId });
            } else {
              resolve({
                status: 'failed',
                orderId: verifiedOrderId,
                message: 'Payment verification pending or incomplete.',
              });
            }
          } catch {
            resolve({
              status: 'failed',
              orderId: verifiedOrderId,
              message: 'Could not verify payment with server.',
            });
          }
        },
        onError: (error: CFErrorResponse, failedOrderId: string) => {
          CFPaymentGatewayService.removeCallback();
          resolve({
            status: 'failed',
            orderId: failedOrderId || data.orderId,
            message: error?.getMessage?.() || 'Payment cancelled or failed.',
          });
        },
      });

      CFPaymentGatewayService.doPayment(dropPayment);
    });
  } catch (err) {
    return {
      status: 'failed',
      orderId: req.orderId,
      message: err instanceof Error ? err.message : 'Unable to start Cashfree checkout.',
    };
  }
}
