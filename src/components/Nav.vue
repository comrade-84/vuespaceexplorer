<template>
  <nav class="nav py-2 justify-content-between d-flex">
    <li class="logo p-2">
      <img src="/src/assets/shared/logo.svg" alt="" />
      <img class="d-none line d-md-block" src="/src/assets/images/line.png" alt="" />
    </li>
    <ul class="nav-links bg-dark text-light mx-3 p-3 d-flex justify-content-center">
      <RouterLink
        :to="{ name: 'home' }"
        :class="{ active: active === 'home' }"
        class="nav-link text-light"
        >Home</RouterLink
      >
      <RouterLink
        :to="{ name: 'destination' }"
        :class="{ active: active === 'destination' }"
        class="nav-link text-light"
        >DESTINATION</RouterLink
      >
      <RouterLink
        :to="{ name: 'crew' }"
        :class="{ active: active === 'crew' }"
        class="nav-link text-light"
        >CREW</RouterLink
      >
      <RouterLink
        :to="{ name: 'tech' }"
        :class="{ active: active === 'tech' }"
        class="nav-link text-light"
        >TECHNOLOGY</RouterLink
      >
    </ul>
    <li class="openimg d-block d-md-none">
      <img class="menu-icon" src="/src/assets/images/menu.png" alt="" /><img
        class="icon-close hidden"
        src=""
        alt=""
      />
    </li>
  </nav>
  <!-- <RouterView /> -->
</template>

<script>
export default {
  props: ['active'],
}
</script>

<style scoped>
/* RouterLink{
  text-decoration: none;
} */
.nav .line {
  position: absolute !important;
  left: 130px;
  top: 40px;
  align-items: center !important;
}
.nav li {
  list-style-type: none;
}
.active {
  border-bottom: 2px solid #fff;
}

.nav-links .nav-link {
  margin: 0 10px;
  font-weight: 500;
  transition: color 0.2s;
}
.nav-links .nav-link:hover {
  color: #ffc107; 
}


@media screen and (max-width: 500px) {
    .nav-links{
        display: none !important; 
        flex-direction: column;
        position: absolute;
        top: 60px;
        right: 0;
        background: linear-gradient(to right, rgb(31, 30, 30), #1C273B);
        width: 50%;
        padding: 20px;
        z-index: 1000;
    }
    .openimg{
        display: block;
    }
    
    .nav-links.active {
        /* transition: all 2s; */
        display: flex !important; /* Show the nav links when active */
    }

    .menu-icon {
        display: inline-flex !important; /* Show the menu icon */
        cursor: pointer;
    }
  }


</style>
