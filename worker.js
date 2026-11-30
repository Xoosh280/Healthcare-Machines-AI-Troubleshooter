export default {

  async fetch(request, env) {

    const url = new URL(request.url);

    // Health check

    if (url.pathname === "/api/health") {

      return Response.json({

        ok: true,

        message: "Healthcare Machines AI backend is running",

        database: !!env.DB

      });

    }

    // Database queries

    const queries = {

      "/api/hospitals":

        "SELECT * FROM hospitals ORDER BY id DESC",

      "/api/equipment":

        "SELECT * FROM equipment ORDER BY id DESC",

      "/api/maintenance":

        "SELECT * FROM maintenance ORDER BY id DESC",

      "/api/calibration":

        "SELECT * FROM calibration ORDER BY id DESC",

      "/api/repair-history":

        "SELECT * FROM repair_history ORDER BY id DESC"

    };

    if (url.pathname.startsWith("/api/")) {

      if (request.method !== "GET") {

        return Response.json(

          { ok: false, error: "Method not allowed" },

          { status: 405 }

        );

      }

      const query = queries[url.pathname];

      if (!query) {

        return Response.json(

          { ok: false, error: "API endpoint not found" },

          { status: 404 }

        );

      }

      try {

        const result = await env.DB.prepare(query).all();

        return Response.json({

          ok: true,

          data: result.results

        });

      } catch (error) {

        return Response.json(

          {

            ok: false,

            error: "Database query failed"

          },

          { status: 500 }

        );

      }

    }

    // Serve website files

    return env.ASSETS.fetch(request);

  }

};
