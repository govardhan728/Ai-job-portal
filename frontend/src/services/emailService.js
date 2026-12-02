// Email Notification Service using Web3Forms
// Only needs ONE access key - get it free at https://web3forms.com

const CONFIG_KEY = "web3forms_config";

export const getEmailConfig = () => {
  try {
    const saved = localStorage.getItem(CONFIG_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error("Failed to load email config", e);
  }
  return {
    accessKey: import.meta.env?.VITE_WEB3FORMS_ACCESS_KEY || "",
    toEmail: "",
  };
};

export const saveEmailConfig = (config) => {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
};

export const triggerDeviceNotification = (title, body) => {
  try {
    if ("Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification(title, { body, icon: "/favicon.svg" });
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then((permission) => {
          if (permission === "granted") {
            new Notification(title, { body, icon: "/favicon.svg" });
          }
        });
      }
    }
  } catch (e) {
    console.error("Device notification error:", e);
  }
};

/**
 * Shared Web3Forms sender so login, signup, and job-application alerts reuse one path.
 */
const sendWeb3FormsEmail = async ({ subject, to, message }) => {
  const config = getEmailConfig();
  if (!config.accessKey) {
    return { emailSent: false, reason: "missing_key" };
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: config.accessKey,
        subject,
        from_name: "AI Job Portal",
        to,
        message,
      }),
    });

    const result = await response.json();
    return {
      emailSent: Boolean(result.success),
      error: result.success ? null : result.message,
    };
  } catch (err) {
    console.error("Web3Forms request failed:", err);
    return { emailSent: false, error: err.message };
  }
};

export const sendLoginNotificationEmail = async ({ user }) => {
  const config = getEmailConfig();
  const userEmail = user?.email || config.toEmail || "";
  const userName = user?.fullName || (userEmail ? userEmail.split("@")[0] : "User");
  const loginTime = new Date().toLocaleString();

  triggerDeviceNotification(
    "🔐 Signed In to AI Job Portal",
    `Welcome back, ${userName}! Signed in at ${new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}.`
  );

  if (!userEmail) {
    return { success: true, emailSent: false };
  }

  const res = await sendWeb3FormsEmail({
    subject: `🔐 New Sign-In Alert – AI Job Portal`,
    to: userEmail,
    message: `
Hi ${userName},

You just signed in to AI Job Portal! 🔐

📋 Sign-In Details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Account   : ${userEmail}
Role      : ${user?.role || "STUDENT"}
Time      : ${loginTime}
Platform  : AI Job Portal Web
━━━━━━━━━━━━━━━━━━━━━━━━━━━

You are ready to browse jobs and apply with 1-click email alerts.

Explore jobs now: https://ai-job-portal-sigma-three.vercel.app/jobs

Best regards,
AI Job Portal Team
    `.trim(),
  });

  return { success: true, ...res, userEmail };
};

export const sendWelcomeRegistrationEmail = async ({ user }) => {
  const userEmail = user?.email || "";
  const userName = user?.fullName || (userEmail ? userEmail.split("@")[0] : "New User");

  triggerDeviceNotification(
    "🎉 Welcome to AI Job Portal!",
    `Hi ${userName}, your account is ready. Start exploring AI jobs!`
  );

  if (!userEmail) {
    return { success: true, emailSent: false };
  }

  const res = await sendWeb3FormsEmail({
    subject: "🎉 Welcome to AI Job Portal!",
    to: userEmail,
    message: `
Hi ${userName},

Welcome to AI Job Portal! 🚀

Your account has been successfully created.

You can now:
• Browse AI-powered job listings
• Upload your resume directly from your device
• Apply with one click and get instant email confirmations

Start exploring: https://ai-job-portal-sigma-three.vercel.app/jobs

Best of luck,
AI Job Portal Team
    `.trim(),
  });

  return { success: true, ...res };
};

export const sendJobApplicationEmail = async ({ user, job }) => {
  const config = getEmailConfig();
  const applicationId = "APP-" + Math.floor(100000 + Math.random() * 900000);
  const candidateEmail = user?.email || config.toEmail || "candidate@example.com";
  const candidateName = user?.fullName || candidateEmail.split("@")[0];

  triggerDeviceNotification(
    `📩 Application Received: ${job?.company || "Company"}`,
    `Hi ${candidateName}, your application for ${job?.title || "the role"} (#${applicationId}) is confirmed!`
  );

  if (!config.accessKey) {
    return {
      success: true,
      emailSent: false,
      applicationId,
      candidateEmail,
      deviceAlertSent: true,
      message: `✅ Application submitted (ID: ${applicationId})! Add your Web3Forms key in Email Alerts to also receive Gmail confirmations.`,
    };
  }

  const res = await sendWeb3FormsEmail({
    subject: `✅ Job Application Confirmed – ${job?.title} at ${job?.company}`,
    to: candidateEmail,
    message: `
Hi ${candidateName},

🎉 Your application has been successfully submitted!

📋 Application Details:
━━━━━━━━━━━━━━━━━━━━━━━━━━━
Application ID : ${applicationId}
Job Title      : ${job?.title || "N/A"}
Company        : ${job?.company || "N/A"}
Location       : ${job?.location || "Hybrid / Remote"}
Salary         : ${job?.salary || "Competitive"}
Applied On     : ${new Date().toLocaleString()}
━━━━━━━━━━━━━━━━━━━━━━━━━━━

We will keep you updated on your application status.

Good luck! 🚀
AI Job Portal Team
    `.trim(),
  });

  if (res.emailSent) {
    return {
      success: true,
      emailSent: true,
      applicationId,
      candidateEmail,
      message: `📧 Confirmation email sent to ${candidateEmail}! Check your inbox.`,
    };
  }

  return {
    success: true,
    emailSent: false,
    error: res.error,
    applicationId,
    candidateEmail,
    message: `Application submitted (ID: ${applicationId}), but email failed: ${res.error || "Check your Access Key"}`,
  };
};
