<template>
	<div :class="badgeClass">
		<slot />
	</div>
</template>

<script setup lang="ts">
	import { computed } from "vue";
	import { cva } from "class-variance-authority";
	import { cn } from "@/lib/utils.ts";

	const badgeVariants = cva(
		"inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium",
		{
			variants: {
				variant: {
					default: "bg-gray-100 text-gray-800",
					outline: "border border-gray-300 text-gray-800",
					success: "bg-green-100 text-green-800",
					warning: "bg-yellow-100 text-yellow-800",
					error: "bg-red-100 text-red-800",
					fire: "bg-fire-100 text-fire-800",
				},
			},
			defaultVariants: {
				variant: "default",
			},
		}
	);

	interface PokemonBadgeProps {
		variant?:
			| "default"
			| "outline"
			| "success"
			| "warning"
			| "error"
			| "fire";
		class?: string;
	}

	const props = withDefaults(defineProps<PokemonBadgeProps>(), {
		variant: "default",
		class: "",
	});

	const badgeClass = computed(() => {
		return cn(badgeVariants({ variant: props.variant }), props.class);
	});
</script>
