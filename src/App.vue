<template>
  <div>
    <h3>{{ title }}</h3>
  </div>
</template>

<script>
import { ref } from "vue";
import service, { get, post } from "./utils/service";
export default {
  name: "App",
  setup() {
    const title = ref("this is the root component");
    get({ url: "1" }).then((res) => {
      console.log(res);
    });
    return { title };
  },
};
</script>

<style scoped></style>
