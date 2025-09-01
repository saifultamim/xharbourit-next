// Actions for recorded video functionality

/**
 * Update video watch time for a student
 * @param {Object} currentContent - The current content object
 * @param {number} watchPercent - The watch percentage
 * @param {string} studentId - The student ID
 * @returns {Promise<Object>} Response object
 */
export const updateVideoWatchTime = async (currentContent, watchPercent, studentId) => {
  try {
    const response = await fetch('/api/stuportal/v1/recorded-video/update-watch-time', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        contentId: currentContent?.xsl,
        watchPercent,
        studentId,
        lessonId: currentContent?.lesson?.xsl,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return {
      status: response.status,
      data: data.data || data,
    };
  } catch (error) {
    console.error('Error updating video watch time:', error);
    throw error;
  }
};

/**
 * Get attended exam details
 * @param {string} studentId - The student ID
 * @param {string} examId - The exam ID
 * @returns {Promise<Object>} Exam details
 */
export const getAttendedExamDetails = async (studentId, examId) => {
  try {
    const response = await fetch(`/api/stuportal/v1/exam/attended-details?studentId=${studentId}&examId=${examId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error getting attended exam details:', error);
    throw error;
  }
};

/**
 * Get quiz result
 * @param {string} studentId - The student ID
 * @param {string} quizId - The quiz ID
 * @returns {Promise<Object>} Quiz result
 */
export const getQuizResult = async (studentId, quizId) => {
  try {
    const response = await fetch(`/api/stuportal/v1/quiz/result?studentId=${studentId}&quizId=${quizId}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error getting quiz result:', error);
    throw error;
  }
};

/**
 * Get new quiz detail with questions
 * @param {Object} quizData - The quiz data object
 * @param {string} studentId - The student ID
 * @returns {Promise<Object>} Quiz details with questions
 */
export const getNewQuizDetailWithQuestion = async (quizData, studentId) => {
  try {
    const response = await fetch('/api/stuportal/v1/quiz/details-with-questions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        quizId: quizData?.xsl,
        studentId,
        quizType: quizData?.xquiz_type,
        lessonSerial: quizData?.xserial,
        quizSet: quizData?.xset,
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error getting quiz details with questions:', error);
    throw error;
  }
};