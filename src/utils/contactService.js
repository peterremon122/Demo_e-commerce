// =========================================================
// CONTACT FORM SUBMISSION — FUTURE INTEGRATION BOUNDARY
//
// No email service is connected yet. `submitContactMessage` is the
// single place to wire up a real provider later (e.g. Hostinger business
// email via a small server-side mail script, or a service like Formspree
// / EmailJS / Resend). Until then this simulates success/failure so the
// Contact page states (loading, success, failure) can be fully tested.
// =========================================================

/**
 * @param {{ fullName: string, email: string, phone: string, subject: string, message: string }} formData
 * @returns {Promise<{success: boolean, demo: boolean, message: string}>}
 */
export async function submitContactMessage(formData) {
  await new Promise((resolve) => setTimeout(resolve, 700));

  if (!formData?.fullName || !formData?.email || !formData?.message) {
    return {
      success: false,
      demo: true,
      message: "Something's missing — please check the form and try again.",
    };
  }

  return {
    success: true,
    demo: true,
    message:
      "Thanks — your message has been prepared (demo mode: connect a real email service to deliver it).",
  };
}

export default submitContactMessage;
