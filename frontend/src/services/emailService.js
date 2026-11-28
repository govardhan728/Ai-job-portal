// Service to send real email notifications using EmailJS REST API
// Works client-side without needing a dedicated backend mail server!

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
    publicKey: import.meta.env?.VITE_EMAILJS_PUBLIC_KEY || "",
  };
};

export const saveEmailConfig = (config) => {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
};

export const sendJobApplicationEmail = async ({ user, job }) => {
  const config = getEmailConfig();
  const applicationId = "APP-" + Math.floor(100000 + Math.random() * 900000);
  const candidateEmail = user?.email || "candidate@example.com";
  const candidateName = user?.fullName || candidateEmail.split("@")[0];

  // If EmailJS is not configured yet, return informative status
  if (!config.serviceId || !config.templateId || !config.publicKey) {
    console.warn("EmailJS keys not configured. To send real emails, provide your EmailJS keys.");
    return {
      success: true,
      emailSent: false,
      applicationId,
      candidateEmail,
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

export const sendWelcomeRegistrationEmail = async ({ user }) => {
  const config = getEmailConfig();
  const candidateEmail = user?.email || "candidate@example.com";
  const candidateName = user?.fullName || candidateEmail.split("@")[0];

  if (!config.serviceId || !config.templateId || !config.publicKey) {
    console.warn("EmailJS keys not configured. To send real emails, provide your EmailJS keys.");
    return {
      success: true,
      emailSent: false,
      candidateEmail,
      message: `Account created for ${candidateEmail}! Set up EmailJS keys to receive real confirmation emails in your inbox.`,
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
        job_title: "Welcome to AI Job Portal",
        company_name: "AI Job Portal Platform",
        application_id: "ACC-" + Math.floor(100000 + Math.random() * 900000),
        location: "Global / Remote",
        salary: "Free Access",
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
        candidateEmail,
        message: `📧 Welcome email sent to ${candidateEmail}! Check your inbox.`,
      };
    } else {
      const errorText = await response.text();
      console.error("EmailJS Error:", errorText);
      return {
        success: false,
        emailSent: false,
        error: errorText,
      };
    }
  } catch (err) {
    console.error("Failed to send welcome email:", err);
    return {
      success: false,
      emailSent: false,
      error: err.message,
    };
  }
};


