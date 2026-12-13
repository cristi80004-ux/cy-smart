export default {
  async fetch(request) {
    return new Response(
      "Salut! Eu sunt CY Smart AI. Serverul funcționează!",
      {
        headers: {
          "Content-Type": "text/plain; charset=UTF-8"
        }
      }
    );
  }
};
