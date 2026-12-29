namespace CineVerse.BusinessLayer.AI
{
    public class OpenAIOptions
    {
        public string ApiKey { get; set; } = string.Empty;

        public string Model { get; set; } = "gpt-6.3-astra";
    }
}