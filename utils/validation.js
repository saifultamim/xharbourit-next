const validate = (formData, formType = "", onlyPhone = false) => {
  let errors = {};
  // let isValid = true;
  const bdPhoneRegex = /^(\+?880|0)1[13456789][0-9]{8}$/;

  // Authentication related form validation
  if (formType == "signup") {
    if (onlyPhone == true) {
      if (!formData.xmobile) {
        errors.xmobile = "Mobile is required";
      } else if (!bdPhoneRegex.test(formData.xmobile)) {
        errors.xmobile = "Mobile is invalid";
      }
    } else {
      if (!formData.xstuname) {
        errors.xstuname = "Name is required";
      }

      if (!formData.xstuemail) {
        errors.xstuemail = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.xstuemail)) {
        errors.xstuemail = "Email is invalid";
      }

      if (!formData.xrefno) {
        errors.xrefno = "Reference is required";
      }

      if (!formData.xpassword) {
        errors.xpassword = "Password is required";
      }

      if (!formData.xcpassword) {
        errors.xcpassword = "Confirm Password is required";
      }
    }
  }

  if (formType == "signin") {
    if (!formData.xmobile) {
      errors.xmobile = "Mobile is required";
    }
    if (!formData.xpassword) {
      errors.xpassword = "Password is required";
    }
  }

  // Join class && Home Work submit form validation.
  if (
    formType == "join-class" ||
    formType == "home-work" ||
    formType == "exam" ||
    formType == "certificate-search" ||
    formType == "notice"
  ) {
    if (!formData.courseCode) {
      errors.courseCode = "Course field is required";
    }
    if (!formData.batch) {
      errors.batch = "Batch field is required";
    }

    // if (!formData.lesson) {
    //   errors.lesson = "Lesson field is required";
    // }

    if (formType == "certificate-search" || formType == "exam") {
      if (!formData.lesson) {
        errors.lesson = "Lesson field is required";
      }
    }
  }

  // FAQ form validation.
  if (formType == "faq") {
    if (!formData.courseCode) {
      errors.courseCode = "Course field is required";
    }
    if (!formData.quesTitle) {
      errors.quesTitle = "Question title field is required";
    }
  }

  return errors;
};

export default validate;
