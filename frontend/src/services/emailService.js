// Email Notification Service using Web3Forms
// Only needs ONE access key - get it free at https://web3forms.com
// Just enter your Gmail → they send you a key → paste it here. Done!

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

export const sendJobApplicationEmail = async ({ user, job }) => {
  const config = getEmailConfig();
  const applicationId = "APP-" + Math.floor(100000 + Math.random() * 900000);
  const candidateEmail = user?.email || config.toEmail || "candidate@example.com";
  const candidateName = user?.fullName || candidateEmail.split("@")[0];

  // Trigger browser push notification immediately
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
      message: `✅ Application submitted (ID: ${applicationId})! To also get a Gmail confirmation, add your Web3Forms key in ⚙ Email Settings.`,
    };
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: config.accessKey,
        subject: `✅ Job Application Confirmed – ${job?.title} at ${job?.company}`,
        from_name: "AI Job Portal",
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
      }),
    });

    const result = await response.json();

    if (result.success) {
      return {
        success: true,
        emailSent: true,
        applicationId,
        candidateEmail,
        message: `📧 Confirmation email sent to ${candidateEmail}! Check your inbox.`,
      };
    } else {
      return {
        success: true,
        emailSent: false,
        error: result.message,
        applicationId,
        candidateEmail,
        message: `Application submitted (ID: ${applicationId}), but email failed: ${result.message}`,
      };
    }
  } catch (err) {
    console.error("Failed to send email:", err);
    return {
      success: true,
      emailSent: false,
      error: err.message,
      applicationId,
      candidateEmail,
      message: `Application submitted (ID: ${applicationId}), but email network call failed.`,
    };
  }
};

export const sendWelcomeRegistrationEmail = async ({ user }) => {
  const config = getEmailConfig();
  const userEmail = user?.email || "";
  const userName = user?.fullName || userEmail.split("@")[0] || "New User";

  // Browser push notification on register
  triggerDeviceNotification(
    "🎉 Welcome to AI Job Portal!",
    `Hi ${userName}, your account is ready. Start exploring AI jobs!`
  );

  if (!config.accessKey || !userEmail) {
    return { success: true, emailSent: false };
  }

  try {
    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: config.accessKey,
        subject: "🎉 Welcome to AI Job Portal!",
        from_name: "AI Job Portal",
        to: userEmail,
        message: `
Hi ${userName},

Welcome to AI Job Portal! 🚀

Your account has been successfully created.

You can now:
• Browse thousands of AI-powered job listings
• Apply with one click and track your applications
• Get real-time email notifications on every application

Start exploring: https://ai-job-portal-sigma-three.vercel.app

Best of luck,
AI Job Portal Team
        `.trim(),
      }),
    });

    const result = await response.json();
    return { success: true, emailSent: result.success };
  } catch (err) {
    console.error("Welcome email failed:", err);
    return { success: true, emailSent: false, error: err.message };
  }
};
