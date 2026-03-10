<script lang="ts">
	let { data } = $props();
</script>

<main
	style="position: fixed; inset: 0; display: grid; place-items: center; background: #111; color: #f5f5f5; font-size: 5rem; font-family: Arial, Helvetica, sans-serif;"
>
	{data.result}
</main>