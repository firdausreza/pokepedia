<template>
	<div id="app" class="min-h-screen bg-gray-50">
		<AppHeader />
		<RouterView />
	</div>
</template>

<script setup lang="ts">
	import { RouterView } from "vue-router";
	import AppHeader from "./components/layout/AppHeader.vue";
</script>
