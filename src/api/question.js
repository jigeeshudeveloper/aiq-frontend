

export async function generateQuiz(subject,number,complexity) {
    const apiKey = import.meta.env.VITE_GROQ_API_KEY;// Replace with your key
   // console.log('This is from question API : ',apiKey);
    
    const url = "https://api.groq.com/openai/v1/chat/completions";

    const prompt = `Generate ${number} multiple choice questions about ${subject}. 
                    Complexity level: ${complexity}. 
                    Return ONLY a JSON array. 
                    Each object must have: 'question', 'options' (array of 4 strings), and 'correct_index' (0-3).`;

    try {
      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          model: "llama-3.3-70b-versatile",
          messages: [
            { role: "system", content: "You are a quiz generator that outputs only raw JSON." },
            { role: "user", content: prompt }
          ],
          response_format: { type: "json_object" }
        })
      });

      const data = await response.json();
      const content = JSON.parse(data.choices[0].message.content);
      
      // Some models nest the array inside a 'questions' key
      const questions = content.questions || content;
      console.log(questions);
      return questions; // Pass data to the parent component
  
    } catch (error) {
      console.error("Error generating quiz:", error);
      //alert("Failed to generate quiz. Check console.");
    } finally {
      //setLoading(false);
    }
}

