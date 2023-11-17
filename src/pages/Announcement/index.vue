<template>
  <div>
    Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto, explicabo. Facere quibusdam fugiat laudantium,
    doloremque officia velit dolore ipsam soluta aspernatur, adipisci nobis. Fugiat pariatur minima ipsum dolor expedita
    nulla?
  </div>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { ref } from 'vue';

export default defineComponent({
  name: 'Announcement-page',
  components: {
  },
  setup() {
    const title = ref('empty');
    return {
      title,
    };
  },
  mounted() {
    console.log('mounted');
  },
});
</script>

<style scoped></style>