class QuestionsController {
  static async getQuestions(req, res) {
    try {
      console.log('no items');
      return res.json([]);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message });
    }
  }

  static async getQuestionById(req, res) {
    try {
      console.log('no items');
      return res.json([]);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message });
    }
  }

  static async createQuestion(req, res) {
    try {
      console.log('no items');
      return res.json([]);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message });
    }
  }
  
  static async deleteQuestion(req, res) {
    try {
      console.log('no items');
      return res.json([]);
    } catch (error) {
      return res
        .status(error.statusCode || 500)
        .json({ description: error.message });
    }
  }
}

export default QuestionsController;