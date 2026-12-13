
const handleSubmit = async (e) => {
  e.preventDefault();

  const formData = new FormData(e.target);

  const data = {
    fullName: formData.get("fullName"),
    email: formData.get("email"),
    mobile: formData.get("mobile"),
    country: formData.get("country"),
    jobRole: formData.get("jobRole"),
    qualification: formData.get("qualification"),
    experience: formData.get("experience"),
    message: formData.get("message")
  };

  const scriptURL = "https://script.google.com/macros/s/AKfycbzQlU0uxh_h5AvS9BkMcsxHTaxs-js-oY7s7jWVxV91AKL_3qE21MgNZGL9MbEfPVlScw/exec";

  try {
    await fetch(scriptURL, {
      method: "POST",
      mode: "no-cors",
      body: new URLSearchParams(data)
    });

    alert("Enquiry submitted successfully!");
    e.target.reset();

  } catch (error) {
    console.error("Submission failed:", error);
    alert("Something went wrong. Please try again.");
  }
};
