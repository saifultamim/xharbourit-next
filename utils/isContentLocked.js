import { CONTENT_TYPE, VIDEO_WATCH_PERCENT } from "@/utils/data/constant";
export const isContentLocked = (learnContent, index, contentType) => {
  const isFirstLesson = index === 0;

  const hasWatchedEnoughVideo =
    parseInt(learnContent.xwatch_time) >= VIDEO_WATCH_PERCENT;

  const isPreviousLessonComplete = learnContent.prev_passed_quiz;
  const hasAttendedClass =
    learnContent.has_live_class && learnContent.is_attend_class;

  if (isFirstLesson && !learnContent.is_lock) {
    if (
      contentType === CONTENT_TYPE.VIDEO ||
      contentType === CONTENT_TYPE.RESOURCE
    ) {
      // Initially unlock video and resource for the first lesson
      return {
        isLocked: false,
      };
    }

    // Unlock quiz if 60% or more of the video is watched
    if (contentType === CONTENT_TYPE.QUIZ && hasWatchedEnoughVideo) {
      return {
        isLocked: false,
      };
    }

    // Lock quiz until the video is watched 60% or more
    return {
      isLocked: true,
      message: "You must watch 60% of the video to unlock the quiz.",
    };
  }

  // Unlock content if all conditions are met (watch time, attended class, passed previous quiz)
  const hasWatchedPreviousLessonEnough =
    parseInt(learnContent.xprev_watch_time) >= VIDEO_WATCH_PERCENT;

  if (!learnContent.is_lock) {
    if (!hasAttendedClass) {
      return {
        isLocked: true,
        message:
          "This content is locked because you did not attend the live class.",
      };
    }

    if (!isPreviousLessonComplete) {
      return {
        isLocked: true,
        message:
          "This content is locked because you did not pass the previous quiz.",
      };
    }

    if (hasWatchedPreviousLessonEnough) {
      if (
        contentType === CONTENT_TYPE.VIDEO ||
        contentType === CONTENT_TYPE.RESOURCE
      ) {
        return { isLocked: false }; // Unlock video and resource if all conditions are met
      }

      if (contentType === CONTENT_TYPE.QUIZ && !hasWatchedEnoughVideo) {
        return {
          isLocked: true,
          message:
            "You must watch at least 60% of the video to unlock the quiz.",
        };
      }

      return { isLocked: false }; // Unlock quiz after all conditions are met
    }

    return {
      isLocked: true,
      message:
        "This content is locked until you meet the required conditions for the previous lesson.",
    };
  }

  return {
    isLocked: true,
    reason: "This content is currently locked.",
  };
};
