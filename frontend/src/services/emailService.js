// Service to send real email notifications using EmailJS REST API
// Works client-side without needing a dedicated backend mail server!

export const sendWelcomeRegistrationEmail = async ({ user }) => {
  const config = getEmailConfig();
  const userEmail = user?.email || "";
  const userName = user?.fullName || userEmail.split("@")[0] || "New User";

  // Browser push notification
  triggerDeviceNotification(
    "🎉 Welcome to AI Job Portal!",
    `Hi ${userName}, your account is ready. Start exploring AI jobs!`
  );

  if (!config.serviceId || !config.templateId || !config.publicKey) {
    return { success: true, emailSent: false };
  }

  try {
    const payload = {
      service_id: config.serviceId,
      template_id: config.templateId,
      user_id: config.publicKey,
      template_params: {
        to_email: userEmail,
        candidate_name: userName,
        job_title: "Welcome to AI Job Portal",
        company_name: "AI Job Portal",
        application_id: "REG-" + Math.floor(100000 + Math.random() * 900000),
        location: "Online",
        salary: "N/A",
        applied_date: new Date().toLocaleString(),
      },
    };

    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    return { success: true, emailSent: response.ok };
  } catch (err) {
    console.error("Welcome email failed:", err);
    return { success: true, emailSent: false, error: err.message };
  }
};

const CONFIG_KEY = "emailjs_config";

export const getEmailConfig = () => {
  try {
    const saved = localStorage.getItem(CONFIG_KEY);
    if (saved) return JSON.parse(saved);
  } catch (e) {
    console.error("Failed to load email config", e);
  }
  return {
    serviceId: import.meta.env?.VITE_EMAILJS_SERVICE_ID || "",
    templateId: import.meta.env?.VITE_EMAILJS_TEMPLATE_ID || "",
    publicKey: import.meta.env?.VITE_EMAILJS_PUBLIC_KEY || "bMDwf6VzKJcXyo7Bk",
  };
};

export const saveEmailConfig = (config) => {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
};

export const triggerDeviceNotification = (title, body) => {
  try {
    if ("Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification(title, {
          body,
          icon: "/favicon.svg",
        });
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then((permission) => {
          if (permission === "granted") {
            new Notification(title, {
              body,
              icon: "/favicon.svg",
            });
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
  const candidateEmail = user?.email || "candidate@example.com";
  const candidateName = user?.fullName || candidateEmail.split("@")[0];

  // Trigger real OS device notification banner
  triggerDeviceNotification(
    `📩 Application Received: ${job.company}`,
    `Hi ${candidateName}, your application for ${job.title} (#${applicationId}) is confirmed!`
  );

  // Check if user accidentally pasted an email address into Service ID or Template ID
  if (config.serviceId?.includes("@") || config.templateId?.includes("@")) {
    return {
      success: true,
      emailSent: false,
      applicationId,
      candidateEmail,
      deviceAlertSent: true,
      error: "Service ID and Template ID must be copied from EmailJS (e.g. service_xxxx and template_xxxx), NOT your email address.",
      message: `Application submitted (ID: ${applicationId})! Note: In Service ID and Template ID, paste the IDs starting with 'service_' and 'template_', not your email.`,
    };
  }

  // If EmailJS is not configured yet, return informative status
  if (!config.serviceId || !config.templateId || !config.publicKey) {
    console.warn("EmailJS keys not configured. To send real emails, provide your EmailJS keys.");
    return {
      success: true,
      emailSent: false,
      applicationId,
      candidateEmail,
      deviceAlertSent: true,
      message: `Application submitted! Configure EmailJS to send real confirmation emails to ${candidateEmail}.`,
    };
  }

  try {
    const payload = {
      service_id: config.serviceId,
      template_id: config.templateId,
      user_id: config.publicKey,
      template_params: {
        to_email: candidateEmail,
        candidate_name: candidateName,
        job_title: job.title,
        company_name: job.company,
        application_id: applicationId,
        location: job.location || "Hybrid / Remote",
        salary: job.salary || "Competitive",
        applied_date: new Date().toLocaleString(),
      },
    };

    const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return {
        success: true,
        emailSent: true,
        applicationId,
        candidateEmail,
        message: `📧 Official confirmation email sent to ${candidateEmail}! Check your inbox / phone notification.`,
      };
    } else {
      const errorText = await response.text();
      console.error("EmailJS API Error:", errorText);
      return {
        success: true,
        emailSent: false,
        error: errorText,
        applicationId,
        candidateEmail,
        message: `Application submitted, but email failed: ${errorText}`,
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
      message: "Application submitted, but email network call failed.",
    };
  }
};

