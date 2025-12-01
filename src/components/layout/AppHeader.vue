<template>
	<header class="bg-slate-100 shadow-sm border-b">
		<div
			class="container max-w-6xl mx-auto px-4 py-3 flex items-center justify-between"
		>
			<RouterLink
				to="/"
				class="text-xl font-bold text-green-500 flex items-center"
			>
				Pokepedia
				<Badge class="ml-2" variant="outline">v2.0.1</Badge>
			</RouterLink>

			<nav class="flex space-x-6">
				<RouterLink to="/auth" class="hover:text-blue-600"
					>Login
				</RouterLink>
			</nav>
		</div>
	</header>
</template>

<script lang="ts" setup>
	import Badge from "../ui/badge/Badge.vue";
</script>
