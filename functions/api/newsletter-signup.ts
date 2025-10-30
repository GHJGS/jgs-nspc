/**
 * Cloudflare Pages Function for Newsletter Signup
 * 
 * This replaces the Express server route and runs automatically as a serverless function.
 * Matches the working implementation pattern from GZG Motorcars.
 */

import { Resend } from 'resend';

interface Env {
  RESEND_API_KEY: string;
  BUSINESS_EMAIL?: string; // Optional: owner notification email (like GZG)
}

// Import email templates - we'll need to inline or import them
// For now, simplified versions - full templates in server/resend-service.ts

export async function onRequestPost(context: { request: Request; env: Env }) {
  try {
    const { request, env } = context;
    const body = await request.json();
    const { email, phone } = body;

    // Validate email
    if (!email || !email.includes('@')) {
      return new Response(
        JSON.stringify({ error: "Please provide a valid email address" }),
        { 
          status: 400,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    // Get API key from Cloudflare Pages environment variables
    const apiKey = env.RESEND_API_KEY;
    
    if (!apiKey) {
      console.error('❌ RESEND_API_KEY not found in environment');
      return new Response(
        JSON.stringify({ error: "Newsletter service not configured" }),
        { 
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    console.log('✅ Creating Resend client with API key');
    const resend = new Resend(apiKey);

    // Format subscription time
    const subscriptionTime = new Date().toLocaleString('en-AU', {
      timeZone: 'Australia/Sydney',
      dateStyle: 'full',
      timeStyle: 'short'
    });

    // Log phone number if provided (optional field)
    if (phone) {
      console.log('📱 Phone number provided:', phone);
    }

    // Get email HTML templates
    const welcomeEmailHTML = getSubscriberEmailHTML(email);
    // Extract body content only (remove DOCTYPE/html/head/body tags for safe embedding)
    const welcomeEmailBodyContent = extractBodyContent(welcomeEmailHTML);
    const ownerNotificationHTML = getOwnerNotificationHTML(email, subscriptionTime, welcomeEmailBodyContent, phone);

    // Send welcome email to subscriber
    console.log('📤 Sending welcome email to:', email);
    const subscriberResult = await resend.emails.send({
      from: 'North Shore Pickleball Club <noreply@mail.northshorepickleballclub.org>',
      to: email,
      subject: 'Welcome to North Shore Pickleball Club Newsletter',
      html: welcomeEmailHTML,
    });

    // Check for errors
    if (subscriberResult.error) {
      console.error('❌ Resend API Error (subscriber):', subscriberResult.error);
      return new Response(
        JSON.stringify({ 
          error: "Failed to subscribe. Please try again later.",
          details: subscriberResult.error 
        }),
        { 
          status: 500,
          headers: { 'Content-Type': 'application/json' }
        }
      );
    }

    console.log('✅ Subscriber email sent successfully:', subscriberResult.data?.id);

    // Send notification to owner
    // Sent FROM: info@mail.northshorepickleballclub.org (verified sending domain)
    // Sent TO: nspcnewsletter@northshorepickleballclub.org (actual email inbox)
    console.log('📤 Sending owner notification...');
    const ownerResult = await resend.emails.send({
      from: 'North Shore Pickleball Club <info@mail.northshorepickleballclub.org>',
      to: 'nspcnewsletter@northshorepickleballclub.org',
      subject: `New Newsletter Subscriber: ${email}`,
      html: ownerNotificationHTML,
    });
    
    console.log('✅ Owner email result:', {
      success: !!ownerResult.data,
      id: ownerResult.data?.id,
      error: ownerResult.error
    });

    // Check for Resend API errors - log but don't fail (subscriber email already sent)
    if (ownerResult.error) {
      console.error('❌❌❌ Resend API Error (owner):', JSON.stringify(ownerResult.error, null, 2));
      console.error('❌ Owner email details:', {
        from: 'North Shore Pickleball Club <info@mail.northshorepickleballclub.org>',
        to: 'nspcnewsletter@northshorepickleballclub.org',
        subject: `New Newsletter Subscriber: ${email}`,
        errorType: ownerResult.error?.name,
        errorMessage: ownerResult.error?.message,
        errorCode: ownerResult.error?.statusCode || ownerResult.error?.status
      });
      console.warn('⚠️ Owner notification failed but subscriber email succeeded');
      // Don't throw - subscriber email already sent successfully
    } else {
      console.log('✅ Owner notification sent successfully');
      console.log('📧 Owner email ID:', ownerResult.data?.id);
      console.log('📧 Owner email sent to: nspcnewsletter@northshorepickleballclub.org');
    }

    return new Response(
      JSON.stringify({ 
        success: true,
        message: "Successfully subscribed to newsletter!" 
      }),
      {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
      }
    );

  } catch (error: any) {
    console.error('❌ Newsletter signup error:', error);
    return new Response(
      JSON.stringify({ 
        error: "Failed to subscribe. Please try again later.",
        details: error.message 
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    );
  }
}

// Full email template - beautiful design matching server/resend-service.ts
function getSubscriberEmailHTML(email: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Welcome to North Shore Pickleball Club</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; background-color: #f0f5fb;">
  <div style="max-width: 600px; margin: 0 auto; background-color: #ffffff;">
    <!-- Pre-header text for email clients -->
    <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all;">
      Welcome to Sydney's fastest-growing pickleball community! Join Australia's growing pickleball movement and millions of players worldwide.
    </div>
    
    <!-- Header with vibrant gradient -->
    <div style="background: linear-gradient(135deg, #09A3FF 0%, #002E5D 60%, #FFE162 100%); padding: 50px 30px 40px; text-align: center; position: relative;">
      <!-- WPA Badge -->
      <div style="margin-bottom: 15px;">
        <div style="display: inline-block; background: rgba(255,255,255,0.15); padding: 12px 20px; border-radius: 20px;">
          <div style="font-size: 13px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px; color: #FFE162;">World Pickleball Association</div>
        </div>
      </div>
      
      <h1 style="color: #ffffff; margin: 0; font-size: 36px; font-weight: 800; text-shadow: 2px 2px 4px rgba(0,0,0,0.2); letter-spacing: -1px;">
        Welcome to North Shore<br>
        <span style="color: #FFE162; font-size: 42px;">Pickleball Club</span>
      </h1>
      <p style="color: #ffffff; margin-top: 12px; font-size: 16px; font-weight: 500; opacity: 0.95; text-shadow: 1px 1px 2px rgba(0,0,0,0.2);">
        Proudly Affiliated with the World Pickleball Association
      </p>
      
      <!-- Badge -->
      <div style="display: inline-block; background-color: rgba(255, 255, 255, 0.2); padding: 8px 20px; border-radius: 20px; margin-top: 15px;">
        <span style="color: #FFE162; font-weight: 600; font-size: 14px;">12 Courts • All Levels • All Ages Welcome</span>
      </div>
    </div>
    
    <!-- Welcome Section with enhanced design -->
    <div style="padding: 45px 35px 20px;">
      <!-- Hero message -->
      <div style="text-align: center; margin-bottom: 35px;">
        <h2 style="color: #002E5D; font-size: 28px; margin-bottom: 12px; font-weight: 700;">
          You're In! Let's Play Pickleball
        </h2>
        <p style="color: #09A3FF; font-size: 17px; margin: 0; font-weight: 500; line-height: 1.6;">
          Join 19.8 million players worldwide in the fastest-growing sport, also exploding across Australia with record growth year after year!
        </p>
      </div>
      
      <!-- Personal welcome -->
      <p style="color: #4a5568; font-size: 16px; margin-bottom: 30px; line-height: 1.7;">
        G'day and welcome! We're absolutely thrilled to have you join Sydney's friendliest and most vibrant pickleball community at North Shore Pickleball Club. Whether you're picking up a paddle for the first time or you're a seasoned player, you've found your home court.
      </p>
      
      <!-- Three-column benefits for all demographics -->
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom: 35px;">
        <tr>
          <td style="padding: 0 5px;">
            <div style="background: linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%); padding: 20px 15px; border-radius: 12px; text-align: center; min-height: 120px;">
              <div style="font-size: 28px; margin-bottom: 8px;">🎯</div>
              <h4 style="color: #002E5D; margin: 0 0 8px 0; font-size: 14px; font-weight: 700;">BEGINNERS</h4>
              <p style="color: #4a5568; margin: 0; font-size: 12px; line-height: 1.4;">Learn from certified coaches with free equipment</p>
            </div>
          </td>
          <td style="padding: 0 5px;">
            <div style="background: linear-gradient(135deg, #fef9e7 0%, #fef3c7 100%); padding: 20px 15px; border-radius: 12px; text-align: center; min-height: 120px;">
              <div style="font-size: 28px; margin-bottom: 8px;">👨‍👩‍👧‍👦</div>
              <h4 style="color: #002E5D; margin: 0 0 8px 0; font-size: 14px; font-weight: 700;">FAMILIES</h4>
              <p style="color: #4a5568; margin: 0; font-size: 12px; line-height: 1.4;">Multi-generational fun for ages 8 to 80+</p>
            </div>
          </td>
          <td style="padding: 0 5px;">
            <div style="background: linear-gradient(135deg, #f3e8ff 0%, #e9d5ff 100%); padding: 20px 15px; border-radius: 12px; text-align: center; min-height: 120px;">
              <div style="font-size: 28px; margin-bottom: 8px;">🏆</div>
              <h4 style="color: #002E5D; margin: 0 0 8px 0; font-size: 14px; font-weight: 700;">COMPETITIVE</h4>
              <p style="color: #4a5568; margin: 0; font-size: 12px; line-height: 1.4;">Tournaments, leagues & ladder challenges</p>
            </div>
          </td>
        </tr>
      </table>
      
      <!-- What you'll receive section -->
      <div style="background-color: #fafbfc; border-radius: 12px; padding: 25px; margin-bottom: 30px;">
        <h3 style="color: #002E5D; margin: 0 0 18px 0; font-size: 20px; font-weight: 600;">
          📬 What's Coming to Your Inbox
        </h3>
        <ul style="color: #4a5568; font-size: 15px; line-height: 2.2; margin: 0; padding-left: 25px;">
          <li><strong style="color: #09A3FF;">Weekly Court Times</strong> – Never miss prime playing hours</li>
          <li><strong style="color: #09A3FF;">Pro Tips from John Gill</strong> – WPA President & certified coach</li>
          <li><strong style="color: #09A3FF;">Tournament Alerts</strong> – Be first to register for competitions</li>
          <li><strong style="color: #09A3FF;">Social Events</strong> – BBQs, round-robins, and member mixers</li>
          <li><strong style="color: #09A3FF;">Equipment Deals</strong> – Exclusive member discounts on paddles & gear</li>
          <li><strong style="color: #09A3FF;">Health & Fitness Tips</strong> – Burn 250-400 calories per hour!</li>
        </ul>
      </div>
      
      <!-- Primary CTA - Book your first session -->
      <div style="background: linear-gradient(135deg, #FFE162 0%, #ffd23f 100%); border-radius: 12px; padding: 30px; text-align: center; margin-bottom: 35px; box-shadow: 0 4px 12px rgba(255, 225, 98, 0.3);">
        <h3 style="color: #002E5D; margin: 0 0 12px 0; font-size: 22px; font-weight: 700;">
          Ready for Your First Game?
        </h3>
        <p style="color: #002E5D; margin: 0 0 20px 0; font-size: 15px; font-weight: 500;">
          Call or text John to book your spot - beginners always welcome!
        </p>
        <a href="tel:0490109334" style="display: inline-block; background-color: #002E5D; color: #FFE162; text-decoration: none; padding: 14px 35px; font-size: 16px; font-weight: 700; border-radius: 30px; box-shadow: 0 4px 8px rgba(0, 46, 93, 0.3);">
          📞 CALL 0490 109 334
        </a>
      </div>
      
      <!-- Quick info grid -->
      <table cellpadding="0" cellspacing="0" border="0" width="100%" style="margin-bottom: 30px;">
        <tr>
          <td style="width: 50%; padding-right: 10px;">
            <div style="border-left: 4px solid #09A3FF; padding-left: 15px;">
              <h4 style="color: #002E5D; margin: 0 0 5px 0; font-size: 16px;">📍 Location</h4>
              <p style="color: #4a5568; margin: 0; font-size: 14px; line-height: 1.5;">
                Warrimoo Oval Courts<br>
                161 Warrimoo Avenue<br>
                St Ives Chase NSW 2075
              </p>
            </div>
          </td>
          <td style="width: 50%; padding-left: 10px;">
            <div style="border-left: 4px solid #FFE162; padding-left: 15px;">
              <h4 style="color: #002E5D; margin: 0 0 5px 0; font-size: 16px;">⏰ Daily Schedule</h4>
              <p style="color: #4a5568; margin: 0; font-size: 14px; line-height: 1.5;">
                Morning: 8am - 12pm<br>
                Evening: 5pm - 9pm<br>
                7 Days a Week!
              </p>
            </div>
          </td>
        </tr>
      </table>
      
      <!-- Fun fact -->
      <div style="background: linear-gradient(135deg, #e0f2fe 0%, #bae6fd 100%); border-radius: 12px; padding: 20px; text-align: center; margin-bottom: 30px;">
        <p style="color: #002E5D; margin: 0; font-size: 16px; font-weight: 600;">
          🌟 Did You Know?
        </p>
        <p style="color: #0369a1; margin: 8px 0 0 0; font-size: 14px;">
          Pickleball has grown 311% in the last 3 years! The average player age is now just 35, making it truly a sport for everyone.
        </p>
      </div>
      
      <!-- Sign off -->
      <p style="color: #4a5568; font-size: 16px; margin-top: 35px; line-height: 1.6;">
        We can't wait to see you on the courts! Bring your energy, bring your friends, and get ready for the most fun you'll have getting fit.
      </p>
      
      <p style="color: #002E5D; font-size: 17px; margin-top: 25px; font-weight: 600;">
        See you soon,<br>
        <span style="color: #09A3FF;">John Gill & The North Shore Pickleball Team</span>
      </p>
    </div>
    
    <!-- Footer with social links -->
    <div style="background: linear-gradient(135deg, #002E5D 0%, #001e3c 100%); padding: 35px 30px; text-align: center;">
      <!-- Social links -->
      <p style="margin: 0 0 20px 0;">
        <a href="https://www.youtube.com/@AussieJohnG" style="display: inline-block; margin: 0 10px;">
          <span style="display: inline-block; width: 40px; height: 40px; line-height: 40px; background-color: rgba(255, 255, 255, 0.1); border-radius: 50%; color: #FFE162; font-size: 20px;">▶</span>
        </a>
      </p>
      
      <p style="color: #ffffff; margin: 0 0 12px 0; font-size: 15px; font-weight: 500;">
        North Shore Pickleball Club
      </p>
      <p style="color: rgba(255, 255, 255, 0.7); margin: 0 0 8px 0; font-size: 13px;">
        Sydney's Premier Pickleball Destination • All Ages Welcome
      </p>
      <p style="color: rgba(255, 255, 255, 0.6); margin: 0; font-size: 12px;">
        © 2025 North Shore Pickleball Club. All rights reserved.<br>
        <a href="mailto:info@northshorepickleballclub.org" style="color: #FFE162; text-decoration: none;">info@northshorepickleballclub.org</a>
      </p>
    </div>
  </div>
</body>
</html>
  `;
}

// Extract body content from full HTML document to safely embed in another email
function extractBodyContent(fullHTML: string): string {
  // Remove DOCTYPE and html tags, extract content between <body> tags
  const bodyMatch = fullHTML.match(/<body[^>]*>([\s\S]*)<\/body>/i);
  if (bodyMatch && bodyMatch[1]) {
    return bodyMatch[1].trim();
  }
  // Fallback: if no body tag found, return as-is (shouldn't happen)
  return fullHTML.replace(/<!DOCTYPE[^>]*>/i, '').replace(/<html[^>]*>/i, '').replace(/<\/html>/i, '').replace(/<head>[\s\S]*?<\/head>/i, '').trim();
}

function getOwnerNotificationHTML(subscriberEmail: string, subscriptionTime: string, welcomeEmailBodyContent: string, phone?: string): string {
  return `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>New Newsletter Subscriber</title>
</head>
<body style="margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; background-color: #f4f7fb;">
  <div style="max-width: 700px; margin: 20px auto;">
    <div style="background-color: #ffffff; border-radius: 8px; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1); margin-bottom: 30px;">
      <div style="background: linear-gradient(135deg, #09A3FF 0%, #002E5D 100%); padding: 25px 30px; border-radius: 8px 8px 0 0;">
        <h2 style="color: #ffffff; margin: 0; font-size: 24px; font-weight: 600;">
          New Newsletter Subscriber
        </h2>
      </div>
      <div style="padding: 30px;">
        <div style="background-color: #f8fafc; border-radius: 8px; padding: 20px; margin-bottom: 20px;">
          <h3 style="color: #002E5D; margin: 0 0 15px 0; font-size: 18px; font-weight: 600;">Subscriber Details</h3>
          <p style="margin: 5px 0; color: #4a5568; font-size: 15px;">
            <strong>Email:</strong> <a href="mailto:${subscriberEmail}" style="color: #09A3FF; text-decoration: none;">${subscriberEmail}</a><br>
            ${phone ? `<strong>Phone:</strong> <a href="tel:${phone}" style="color: #09A3FF; text-decoration: none;">${phone}</a> (SMS notifications enabled)<br>` : ''}
            <strong>Subscription Time:</strong> ${subscriptionTime}<br>
            <strong>Source:</strong> North Shore Pickleball Club Website Newsletter Form
          </p>
        </div>
        <div style="background-color: #e6fffa; border-radius: 8px; padding: 15px; margin-bottom: 20px;">
          <p style="color: #047857; margin: 0; font-size: 14px; font-weight: 500;">
            ✅ Welcome email successfully sent to subscriber
          </p>
        </div>
        <p style="color: #4a5568; margin: 20px 0; font-size: 14px;">
          The welcome email below was sent to the subscriber. You may want to follow up with them personally to welcome them to the club!
        </p>
      </div>
    </div>
    
    <!-- Separator -->
    <div style="text-align: center; margin: 30px 0;">
      <p style="color: #94a3b8; font-size: 13px; text-transform: uppercase; letter-spacing: 1px; font-weight: 600;">
        Copy of Welcome Email Sent to Subscriber
      </p>
    </div>
    
    <!-- Welcome Email Copy -->
    <div style="border: 2px solid #e2e8f0; border-radius: 8px; overflow: hidden; background-color: #ffffff;">
      ${welcomeEmailBodyContent}
    </div>
    
    <!-- Footer note -->
    <div style="text-align: center; margin-top: 30px; padding: 20px;">
      <p style="color: #718096; font-size: 12px; margin: 0;">
        This is an automated notification from the North Shore Pickleball Club newsletter system.<br>
        Sent to nspcnewsletter@northshorepickleballclub.org
      </p>
    </div>
  </div>
</body>
</html>
  `;
}

