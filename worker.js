export default {

  async fetch(request, env) {

    const url = new URL(request.url);

    if (url.pathname === "/api/health") {

      return Response.json({

        ok: true,

        message: "Healthcare Machines AI backend is running"

      });

    }

    if (url.pathname.startsWith("/api/")) {

      return Response.json(

        { error: "API endpoint not found" },

        { status: 404 }

      );

    }

    return env.ASSETS.fetch(request);

  }

};
