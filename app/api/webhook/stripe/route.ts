import { NextResponse } from "next/server";
import { Stripe } from "stripe";
import { handleOrderSession } from "@/types/order";
import { buffer } from "micro";

// 初始化 Stripe
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY || '', {
  apiVersion: '2023-10-16',
});

// Stripe webhook 密钥
const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

export async function POST(req: Request) {
  try {
    // 获取原始请求体
    const payload = await req.text();
    const sig = req.headers.get('stripe-signature') || '';

    let event;

    try {
      // 验证 webhook 签名
      event = stripe.webhooks.constructEvent(payload, sig, endpointSecret);
      console.log("Webhook verified:", event.type);
    } catch (err: any) {
      console.error(`Webhook signature verification failed: ${err.message}`);
      return NextResponse.json(
        { error: `Webhook signature verification failed: ${err.message}` },
        { status: 400 }
      );
    }

    // 处理不同类型的事件
    switch (event.type) {
      case 'checkout.session.completed':
        const session = event.data.object as Stripe.Checkout.Session;
        
        // 处理订单支付完成
        await handleOrderSession(session);
        console.log(`Payment successful for order: ${session.metadata?.order_no}`);
        break;
        
      case 'payment_intent.succeeded':
        const paymentIntent = event.data.object as Stripe.PaymentIntent;
        console.log(`PaymentIntent successful: ${paymentIntent.id}`);
        break;
        
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    // 返回成功响应
    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error("Webhook error:", error);
    return NextResponse.json(
      { error: error.message || "Webhook processing failed" },
      { status: 500 }
    );
  }
}

// 配置 bodyParser 为 false，以获取原始请求体
export const config = {
  api: {
    bodyParser: false,
  },
}; 