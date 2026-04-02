import { serve } from "https://deno.land/std@0.190.0/http/server.ts";

const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

interface PluginOrderRequest {
  name: string;
  email: string;
  phone: string;
  pluginName: string;
  pluginPrice: string;
  paymentMethod: string;
  transactionId: string;
}

const handler = async (req: Request): Promise<Response> => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const {
      name,
      email,
      phone,
      pluginName,
      pluginPrice,
      paymentMethod,
      transactionId,
    }: PluginOrderRequest = await req.json();

    // Basic validation
    if (!name || !email || !phone || !pluginName || !transactionId) {
      return new Response(
        JSON.stringify({ error: "Missing required fields" }),
        { status: 400, headers: { "Content-Type": "application/json", ...corsHeaders } }
      );
    }

    console.log("New plugin order received:", { name, email, pluginName, paymentMethod, transactionId });

    // Notify owner
    const ownerEmailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Plugin Sales <onboarding@resend.dev>",
        to: ["parthosamadder00@gmail.com"],
        subject: `🛒 New Plugin Order — ${pluginName} (${paymentMethod})`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #e2e8f0; padding: 32px; border-radius: 12px;">
            <h1 style="color: #00ffcc; border-bottom: 2px solid #00ffcc; padding-bottom: 12px; margin-top: 0;">
              🛒 New Plugin Order Received!
            </h1>

            <div style="background: #1e293b; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h2 style="color: #00ffcc; margin-top: 0;">Plugin Details</h2>
              <p><strong>Plugin:</strong> ${pluginName}</p>
              <p><strong>Price:</strong> ${pluginPrice}</p>
              <p><strong>License:</strong> Original Licensed</p>
            </div>

            <div style="background: #1e293b; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <h2 style="color: #00ffcc; margin-top: 0;">Customer Details</h2>
              <p><strong>Name:</strong> ${name}</p>
              <p><strong>Email:</strong> ${email}</p>
              <p><strong>Phone:</strong> ${phone}</p>
            </div>

            <div style="background: #1e293b; padding: 20px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #f59e0b;">
              <h2 style="color: #f59e0b; margin-top: 0;">Payment Info</h2>
              <p><strong>Method:</strong> ${paymentMethod}</p>
              <p><strong>Transaction ID:</strong> <span style="font-family: monospace; background: #0f172a; padding: 4px 8px; border-radius: 4px; color: #00ffcc;">${transactionId}</span></p>
            </div>

            <p style="color: #64748b; font-size: 12px; margin-top: 24px;">
              Please verify the payment and send the plugin download link to the customer at: <strong>${email}</strong>
            </p>
          </div>
        `,
      }),
    });

    if (!ownerEmailRes.ok) {
      const err = await ownerEmailRes.json();
      throw new Error(err.message || "Failed to send notification");
    }

    // Confirmation email to buyer
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${RESEND_API_KEY}`,
      },
      body: JSON.stringify({
        from: "Raju Samadder <onboarding@resend.dev>",
        to: [email],
        subject: `✅ Order Confirmed — ${pluginName}`,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; background: #0f172a; color: #e2e8f0; padding: 32px; border-radius: 12px;">
            <h1 style="color: #00ffcc; margin-top: 0;">✅ Order Received!</h1>
            <p>Hi <strong>${name}</strong>, thank you for your purchase!</p>

            <div style="background: #1e293b; padding: 20px; border-radius: 8px; margin: 20px 0;">
              <p><strong>Plugin:</strong> ${pluginName}</p>
              <p><strong>Amount Paid:</strong> ${pluginPrice}</p>
              <p><strong>Transaction ID:</strong> ${transactionId}</p>
              <p><strong>License:</strong> Original Licensed</p>
            </div>

            <p>I will verify your payment and send the plugin download link within <strong>2–6 hours</strong>.</p>
            <p>For any queries, WhatsApp me at: <strong>+8801XXXXXXXXX</strong></p>
            <br/>
            <p style="color: #64748b;">— Raju Samadder</p>
          </div>
        `,
      }),
    });

    return new Response(
      JSON.stringify({ success: true }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  } catch (error: any) {
    console.error("Plugin order error:", error);
    return new Response(
      JSON.stringify({ error: error.message }),
      { status: 500, headers: { "Content-Type": "application/json", ...corsHeaders } }
    );
  }
};

serve(handler);
