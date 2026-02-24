<template>
  <div class="min-h-screen bg-white text-black">
    <main class="mx-auto w-full max-w-4xl px-4 py-10">
      <header class="mb-10 border-b border-black pb-4">
        <h1 class="text-2xl font-semibold">Project1 Frontend</h1>
        <p class="mt-2 text-sm">Minimal Vue + Tailwind</p>
        <p class="mt-1 text-xs">API: {{ apiBase }}</p>
      </header>

      <section class="mb-10">
        <h2 class="text-lg font-semibold">Auth</h2>
        <div class="mt-4 grid gap-6 md:grid-cols-2">
          <form class="border border-black p-4" @submit.prevent="onLogin">
            <h3 class="text-sm font-semibold">Login</h3>
            <div class="mt-3 grid gap-2">
              <input
                v-model="loginForm.username"
                class="w-full border border-black px-2 py-1 text-sm"
                type="text"
                placeholder="username"
                required
              />
              <input
                v-model="loginForm.password"
                class="w-full border border-black px-2 py-1 text-sm"
                type="password"
                placeholder="password"
                required
              />
              <button
                class="mt-2 border border-black px-3 py-1 text-sm hover:bg-black hover:text-white"
                type="submit"
              >
                Login
              </button>
            </div>
          </form>

          <form class="border border-black p-4" @submit.prevent="onRegister">
            <h3 class="text-sm font-semibold">Register</h3>
            <div class="mt-3 grid gap-2">
              <input
                v-model="registerForm.name"
                class="w-full border border-black px-2 py-1 text-sm"
                type="text"
                placeholder="name"
                required
              />
              <input
                v-model="registerForm.email"
                class="w-full border border-black px-2 py-1 text-sm"
                type="email"
                placeholder="email"
                required
              />
              <input
                v-model="registerForm.username"
                class="w-full border border-black px-2 py-1 text-sm"
                type="text"
                placeholder="username (optional)"
              />
              <input
                v-model="registerForm.password"
                class="w-full border border-black px-2 py-1 text-sm"
                type="password"
                placeholder="password"
                required
              />
              <button
                class="mt-2 border border-black px-3 py-1 text-sm hover:bg-black hover:text-white"
                type="submit"
              >
                Register
              </button>
            </div>
          </form>
        </div>

        <div class="mt-4 flex flex-wrap items-center gap-3">
          <button
            class="border border-black px-3 py-1 text-sm hover:bg-black hover:text-white"
            @click="onMe"
          >
            Load /me
          </button>
          <button
            class="border border-black px-3 py-1 text-sm hover:bg-black hover:text-white"
            @click="onLogout"
          >
            Logout
          </button>
          <span class="text-xs">Token: {{ tokenPreview }}</span>
        </div>
        <div v-if="me" class="mt-3 border border-black p-3 text-xs">
          <div>ID: {{ me.id }}</div>
          <div>Email: {{ me.email }}</div>
          <div>Name: {{ me.name }}</div>
          <div>Username: {{ me.username || "-" }}</div>
          <div>Active: {{ me.is_active }}</div>
        </div>
      </section>

      <section class="mb-10">
        <h2 class="text-lg font-semibold">Posts</h2>
        <div class="mt-4 flex flex-wrap items-center gap-3">
          <button
            class="border border-black px-3 py-1 text-sm hover:bg-black hover:text-white"
            @click="loadPosts"
          >
            Refresh
          </button>
          <span class="text-xs">Count: {{ posts.length }}</span>
        </div>

        <div class="mt-4 grid gap-6 md:grid-cols-2">
          <form class="border border-black p-4" @submit.prevent="onCreatePost">
            <h3 class="text-sm font-semibold">Create Post</h3>
            <div class="mt-3 grid gap-2">
              <input
                v-model="createForm.title"
                class="w-full border border-black px-2 py-1 text-sm"
                type="text"
                placeholder="title"
                required
              />
              <textarea
                v-model="createForm.content"
                class="h-24 w-full border border-black px-2 py-1 text-sm"
                placeholder="content"
                required
              ></textarea>
              <button
                class="mt-2 border border-black px-3 py-1 text-sm hover:bg-black hover:text-white"
                type="submit"
              >
                Create
              </button>
            </div>
          </form>

          <form class="border border-black p-4" @submit.prevent="onUpdatePost">
            <h3 class="text-sm font-semibold">Update Post</h3>
            <div class="mt-3 grid gap-2">
              <input
                v-model.number="updateForm.id"
                class="w-full border border-black px-2 py-1 text-sm"
                type="number"
                placeholder="post id"
                required
              />
              <input
                v-model="updateForm.title"
                class="w-full border border-black px-2 py-1 text-sm"
                type="text"
                placeholder="title"
                required
              />
              <textarea
                v-model="updateForm.content"
                class="h-24 w-full border border-black px-2 py-1 text-sm"
                placeholder="content"
                required
              ></textarea>
              <button
                class="mt-2 border border-black px-3 py-1 text-sm hover:bg-black hover:text-white"
                type="submit"
              >
                Update
              </button>
            </div>
          </form>
        </div>

        <form class="mt-6 border border-black p-4" @submit.prevent="onDeletePost">
          <h3 class="text-sm font-semibold">Delete Post</h3>
          <div class="mt-3 flex flex-wrap items-center gap-2">
            <input
              v-model.number="deleteId"
              class="w-40 border border-black px-2 py-1 text-sm"
              type="number"
              placeholder="post id"
              required
            />
            <button
              class="border border-black px-3 py-1 text-sm hover:bg-black hover:text-white"
              type="submit"
            >
              Delete
            </button>
          </div>
        </form>

        <div class="mt-6 border border-black">
          <div class="border-b border-black p-2 text-xs font-semibold">List</div>
          <div class="divide-y divide-black">
            <div v-for="post in posts" :key="post.id" class="p-3 text-xs">
              <div class="flex items-center justify-between">
                <div class="font-semibold">{{ post.title }}</div>
                <div>ID: {{ post.id }}</div>
              </div>
              <div class="mt-1">{{ post.content }}</div>
              <div class="mt-2 text-[10px]">
                published: {{ post.published }} | views: {{ post.views }} | created:
                {{ post.created_at }}
              </div>
            </div>
            <div v-if="posts.length === 0" class="p-3 text-xs">No posts</div>
          </div>
        </div>
      </section>

      <section>
        <h2 class="text-lg font-semibold">Status</h2>
        <div class="mt-2 border border-black p-3 text-xs">
          <div>Last action: {{ statusMessage }}</div>
          <div v-if="errorMessage" class="mt-1">Error: {{ errorMessage }}</div>
        </div>
      </section>
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, ref } from "vue";
import {
  API_BASE,
  createPost,
  deletePost,
  getMe,
  getPosts,
  getToken,
  loginUser,
  logoutUser,
  registerUser,
  updatePost,
} from "./lib/api";

const apiBase = API_BASE;

const loginForm = ref({ username: "", password: "" });
const registerForm = ref({
  name: "",
  email: "",
  username: "",
  password: "",
});

const createForm = ref({ title: "", content: "" });
const updateForm = ref({ id: null, title: "", content: "" });
const deleteId = ref(null);

const posts = ref([]);
const me = ref(null);
const statusMessage = ref("ready");
const errorMessage = ref("");

const tokenPreview = computed(() => {
  const token = getToken();
  if (!token) return "none";
  return `${token.slice(0, 10)}...`;
});

function setStatus(message) {
  statusMessage.value = message;
  errorMessage.value = "";
}

function setError(error) {
  errorMessage.value = error?.message || "Unknown error";
}

async function onLogin() {
  try {
    setStatus("logging in...");
    await loginUser(loginForm.value);
    setStatus("login success");
  } catch (err) {
    setError(err);
  }
}

async function onRegister() {
  try {
    setStatus("registering...");
    const payload = {
      name: registerForm.value.name,
      email: registerForm.value.email,
      password: registerForm.value.password,
      username: registerForm.value.username || null,
    };
    await registerUser(payload);
    setStatus("register success");
  } catch (err) {
    setError(err);
  }
}

async function onMe() {
  try {
    setStatus("loading /me...");
    me.value = await getMe();
    setStatus("loaded /me");
  } catch (err) {
    setError(err);
  }
}

function onLogout() {
  logoutUser();
  me.value = null;
  setStatus("logged out");
}

async function loadPosts() {
  try {
    setStatus("loading posts...");
    posts.value = await getPosts();
    setStatus("posts loaded");
  } catch (err) {
    setError(err);
  }
}

async function onCreatePost() {
  try {
    setStatus("creating post...");
    await createPost(createForm.value);
    createForm.value.title = "";
    createForm.value.content = "";
    await loadPosts();
    setStatus("post created");
  } catch (err) {
    setError(err);
  }
}

async function onUpdatePost() {
  try {
    setStatus("updating post...");
    await updatePost(updateForm.value.id, {
      title: updateForm.value.title,
      content: updateForm.value.content,
    });
    await loadPosts();
    setStatus("post updated");
  } catch (err) {
    setError(err);
  }
}

async function onDeletePost() {
  try {
    setStatus("deleting post...");
    await deletePost(deleteId.value);
    deleteId.value = null;
    await loadPosts();
    setStatus("post deleted");
  } catch (err) {
    setError(err);
  }
}

onMounted(() => {
  loadPosts();
});
</script>
