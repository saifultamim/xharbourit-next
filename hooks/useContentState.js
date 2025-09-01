import { useState, useCallback } from 'react';

const useContentState = (initialContents = []) => {
  const [state, setState] = useState({
    contents: initialContents,
    currentContentIndex: 0,
    openAccordionIndex: 0,
    selectedContent: null,
    selectedVideo: null,
    isClassAttended: false,
    prevWatchPercent: 0,
    watchPercent: 0,
    selectedContenttype: null,
    selectedResource: null,
    selectedQuiz: null,
    isQuizPassed: false,
    quizResult: null,
    loading: false,
    failureMessage: null,
  });

  const updateState = useCallback((updates) => {
    setState(prevState => ({
      ...prevState,
      ...updates
    }));
  }, []);

  const updateContentData = useCallback((index, updatedData) => {
    setState(prevState => {
      const updatedContents = [...prevState.contents];
      if (updatedContents[index]) {
        updatedContents[index] = {
          ...updatedContents[index],
          ...updatedData
        };
      }
      return {
        ...prevState,
        contents: updatedContents
      };
    });
  }, []);

  return [state, updateState, updateContentData];
};

export default useContentState;