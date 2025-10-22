const fs = require('fs');

const collection = {
  info: {
    name: "Bright Future API",
    schema: "https://schema.getpostman.com/json/collection/v2.1.0/collection.json"
  },
  item: [],
  variable: [
    {
      key: "baseUrl",
      value: "http://localhost:3000",
      type: "string"
    }
  ]
};

function toRawJSONString(obj) {
  return JSON.stringify(obj, null, 2).replace(/\n/g, '\\n').replace(/"/g, '\\"').replace(/\\\\n/g, '\\n');
}

function makeCrudItems(name, path, sampleBody = null) {
  const basePath = path.split('/');
  const items = [];

  // GET ALL
  items.push({
    name: `Get All ${name}`,
    request: {
      method: "GET",
      url: {
        raw: `{{baseUrl}}/api/${path}`,
        host: ["{{baseUrl}}"],
        path: ["api", ...basePath]
      }
    }
  });

  // GET BY ID
  items.push({
    name: `Get ${name} by ID`,
    request: {
      method: "GET",
      url: {
        raw: `{{baseUrl}}/api/${path}/:id`,
        host: ["{{baseUrl}}"],
        path: ["api", ...basePath, ":id"],
        variable: [{ key: "id", value: "" }]
      }
    }
  });

  if (sampleBody) {
    // CREATE
    items.push({
      name: `Create ${name}`,
      request: {
        method: "POST",
        header: [{ key: "Content-Type", value: "application/json" }],
        url: {
          raw: `{{baseUrl}}/api/${path}`,
          host: ["{{baseUrl}}"],
          path: ["api", ...basePath]
        },
        body: {
          mode: "raw",
          raw: toRawJSONString(sampleBody)
        }
      }
    });

    // UPDATE
    items.push({
      name: `Update ${name}`,
      request: {
        method: "PUT",
        header: [{ key: "Content-Type", value: "application/json" }],
        url: {
          raw: `{{baseUrl}}/api/${path}/:id`,
          host: ["{{baseUrl}}"],
          path: ["api", ...basePath, ":id"],
          variable: [{ key: "id", value: "" }]
        },
        body: {
          mode: "raw",
          raw: toRawJSONString(sampleBody)
        }
      }
    });

    // DELETE
    items.push({
      name: `Delete ${name}`,
      request: {
        method: "DELETE",
        url: {
          raw: `{{baseUrl}}/api/${path}/:id`,
          host: ["{{baseUrl}}"],
          path: ["api", ...basePath, ":id"],
          variable: [{ key: "id", value: "" }]
        }
      }
    });
  }

  return { name, item: items };
}

// Add users (custom format from your sample)
collection.item.push({
  name: "Users",
  item: [
    {
      name: "Register User",
      request: {
        method: "POST",
        header: [{ key: "Content-Type", value: "application/json" }],
        url: {
          raw: "{{baseUrl}}/api/users/register",
          host: ["{{baseUrl}}"],
          path: ["api", "users", "register"]
        },
        body: {
          mode: "raw",
          raw: "{\n  \"username\": \"testuser\",\n  \"email\": \"test@example.com\",\n  \"password\": \"password123\",\n  \"firstName\": \"Test\",\n  \"lastName\": \"User\"\n}"
        }
      }
    },
    {
      name: "Login User",
      request: {
        method: "POST",
        header: [{ key: "Content-Type", value: "application/json" }],
        url: {
          raw: "{{baseUrl}}/api/users/login",
          host: ["{{baseUrl}}"],
          path: ["api", "users", "login"]
        },
        body: {
          mode: "raw",
          raw: "{\n  \"usernameOrEmail\": \"testuser\",\n  \"password\": \"password123\"\n}"
        }
      }
    }
  ]
});

// Add other entities
collection.item.push(makeCrudItems("Schedules", "schedules", {
  student_id: "",
  course_id: "",
  day: "Monday",
  time: "10:00"
}));

collection.item.push(makeCrudItems("Todos", "todos", {
  title: "Sample Task",
  description: "Task details",
  completed: false
}));

collection.item.push(makeCrudItems("Departments", "departments", {
  name: "Computer Science",
  university_id: ""
}));

collection.item.push(makeCrudItems("Universities", "universities", {
  name: "Tech University",
  location: "City Name"
}));

collection.item.push(makeCrudItems("Subjects", "subjects", {
  name: "Mathematics",
  code: "MATH101",
  department_id: ""
}));

collection.item.push(makeCrudItems("Students", "students", {
  firstName: "Jane",
  lastName: "Doe",
  email: "jane@example.com",
  dateOfBirth: "2001-01-01",
  department_id: "",
  university_id: ""
}));

collection.item.push(makeCrudItems("Courses", "courses", {
  title: "Course Title",
  description: "Course description",
  credits: 3,
  department: "",
  instructor_id: "",
  university_id: ""
}));

collection.item.push(makeCrudItems("Entity Counts", "entity-counts", {}));
collection.item.push(makeCrudItems("Media", "media", {
  name: "Image name",
  type: "image/png",
  url: "http://example.com/image.png"
}));
collection.item.push(makeCrudItems("Counts", "counts", {}));

// Save to file
fs.writeFileSync("postman_collection.json", JSON.stringify(collection, null, 2));
console.log("✅ postman_collection.json generated.");
