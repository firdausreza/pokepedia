<template>
	<Card class="min-w-[225px]">
		<CardHeader>
			<CardTitle class="text-sm">
				<Badge variant="outline"> #001 </Badge>
			</CardTitle>
		</CardHeader>
    <CardContent>
      <div class="flex flex-col w-full">
        <figure class="w-full aspect-square">
          <div class="w-full h-full flex bg-neutral-200"></div>
        </figure>
        
      </div>
    </CardContent>
	</Card>
</template>

<script setup lang="ts">
	import Badge from "../ui/badge/Badge.vue";
	import Card from "../ui/card/Card.vue";
import CardContent from "../ui/card/CardContent.vue";
	import CardHeader from "../ui/card/CardHeader.vue";
	import CardTitle from "../ui/card/CardTitle.vue";
</script>
