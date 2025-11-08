export async function sendMessage(message: string) {
  const result = await fetch("http://localhost:8000/chatbot/prompt", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ question: message }),
  });

  if (!result.ok) {
    throw new Error("Failed to fetch bot response");
  }

  const data = await result.json();
  return data;
}