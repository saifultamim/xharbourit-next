import { EmptyList } from "@/components/ui/EmptyList";
import { ValidationAlerts } from "./ValidationAlerts";
import { ExamQuestionCard } from "./ExamQuestionCard";
import { ExamViewType } from "@/utils/data/constant";

const ExamQuestions = ({ exam }) => {
  const result = {
    success: true,
    data: {
      questions: [
        {
          xexamquessl: "1",
          xans: "xans",
          qmark: "qmark",
          xoption: "xoption",
          xquestiontitle: "xquestiontitle",
          xoption: JSON.stringify({
            1: "Option A",
            2: "Option B",
            3: "Option C",
            4: "Option D",
          }),
        },
      ],
    },
  };
  if (!result.success) {
    <ValidationAlerts
      type={result.errorType}
      message="Failed to load questions"
    />;
  }

  if (!result.data?.questions.length) {
    return (
      <EmptyList
        title="No questions found"
        description="It looks like there are no questions available for this exam at the moment. Please check back later or contact support for more information."
      />
    );
  }

  return (
    <ExamQuestionCard
      exam={exam}
      questions={result.data?.questions}
      mode={ExamViewType.START}
    />
  );
};
export default ExamQuestions;
