<script setup>
import TheWelcome from './components/TheWelcome.vue'
</script>

<template>
  <header>
        <div class="wrapper">
      <div class="main-title">
        <h1>邵昱旻的第一个vue项目上线啦！</h1>

        <h3 class="sub-title">正在学习 Vue3！</h3>
      </div>
    </div>
  </header>

  <main>
    <TheWelcome />
  </main>
</template>

<style scoped>
header {
  line-height: 1.5;
}

.logo {
  display: block;
  margin: 0 auto 2rem;
}

.main-title {
  text-align: center;
}

.sub-title {
  color: #888;
  font-weight: normal;
  margin-top: 0px; 
}

@media (min-width: 1024px) {
  header {
    display: flex;
    place-items: center;
    padding-right: calc(var(--section-gap) / 2);
  }

  .logo {
    margin: 0 2rem 0 0;
  }

  header .wrapper {
    display: flex;
    place-items: flex-start;
    flex-wrap: wrap;
  }

  .main-title {
    text-align: left;
  }
}
</style>