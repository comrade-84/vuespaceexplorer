<template>
  <div class="destination">
    <nav-bar active="destination" />
    <div class="destination">
      <p class="des-overview"><span class="des-num">01</span> PICK YOUR DESTINATION</p>
      <div class="destination-data">
        <div id="destination-img animate__animated animate__fadeInLeft">
          <img class="destination-img" :src="destinations[selected].images.png" alt="" />
        </div>
        <div class="destination-info">
          <div>
            <ul class="des-navs">
              <li
                v-for="(dest, index) in destinations"
                :key="dest.name"
                class="mini-nav"
                :class="{ active: selected === index }"
                @click="selectDestination(index)"
              >
                {{ dest.name }}
              </li>
            </ul>
          </div>
          <div class="des-title">{{ destinations[selected].name }}</div>
          <div class="des-info">{{ destinations[selected].description }}</div>
          <hr />
          <div class="des-distance-time d-block d-xl-flex justify-content-between">
            <div class="distance">
              <p class="" style="opacity: 0.8">AVR. DISTANCE</p>
              <p class="dis-value fs-2">{{ destinations[selected].distance }}</p>
            </div>
            <div class="time">
              <P style="opacity: 0.8">EST. TRAVEL TIME</P>
              <p class="time-value fs-2">{{ destinations[selected].travel }}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import data from '../assets/data.json'
export default {
  data() {
    return {
      destinations: data.destinations,
      selected: 0,
    }
  },
  methods: {
    selectDestination(index) {
      this.selected = index
    },
  },
}
</script>

<style scoped>
.destination{
  background-image: url(/src/assets/destination/background-destination-desktop.jpg);
  height: 100vh;
}
.destination-data {
  width: 80%;
  margin: 20px auto;
  display: flex;
  align-items: center;
  justify-content: space-evenly;
  color: #fff;
}
.destination-info {
  width: 40%;
}
#destination-img {
  width: 30%;
}
#destination-img img {
  width: 100%;
}

.des-navs {
  display: flex;
  /* border: 1px solid red; */
  width: 60%;
  text-transform: uppercase;
  gap: 30px;
  justify-content: center !important;
}
.mini-nav.active {
  opacity: 1;
  border-bottom: 2px solid #fff;
}

.des-navs li {
  cursor: pointer;
  position: relative;
  list-style-type: none;
}
.des-title {
  font-size: 65px;
  text-transform: uppercase;
}
.des-distance-time {
  width: 80%;
  text-transform: uppercase;
}
.des-info {
  line-height: 2;
  opacity: 0.7;
}
.mini-nav {
  opacity: 0.7;
}
.mini-nav:hover {
  opacity: 1;
}
.des-overview {
  margin-bottom: 60px;
  padding-left: 150px;
  color: #fff;
}
.des-num {
  opacity: 0.7;
}

@media screen and (max-width: 500px) {
  .destination{
    height: auto;
  }
  .nav-links {
    display: none !important; /* Hide the nav links by default */
    flex-direction: column;
    position: absolute;
    top: 60px;
    right: 0;
    background: linear-gradient(to right, rgb(31, 30, 30), #1c273b);
    width: 50%;
    padding: 20px;
    z-index: 1000;
  }

  .nav-links.active {
    display: flex !important; /* Show the nav links when active */
  }

  .menu-icon {
    display: block !important;
    cursor: pointer;
  }

  .destination-data {
    flex-direction: column;
    width: 100%;
    text-align: center;
  }

  #destination-img {
    width: 80%; /* Adjust image size for smaller screens */
    margin-bottom: 20px;
  }
  .destination-img {
    /* border: 1px solid red !important; */
    width: 80% !important;
  }

  .destination-info {
    width: 90%; /* Adjust info width */
    text-align: center;
    font-size: 14px;
  }

  .des-overview {
    margin-bottom: 70px;
    padding-left: 0px;
    text-align: center;
    color: #fff;
  }
  .des-navs {
    /* border: 1px solid red; */
    width: 100%;
    text-transform: uppercase;
    /* gap: 10px; */
    margin-top: 40px;
    justify-content: center !important;
  }
  .des-info {
    width: 100% !important;
    line-height: 2;
    opacity: 0.7;
  }
  .des-distance-time {
    width: 100%;
    text-transform: uppercase;
  }
}

.menu-icon {
  display: none; /* Hide the menu icon by default */
  width: 30px;
  height: 30px;
}

.hidden {
  display: none !important;
}

@media screen and (min-width: 501px) and (max-width: 768px) {
  .nav-links {
    width: 80%;
  }
  .line {
    opacity: 0;
  }
  .destination-data {
    flex-direction: column;
  }
  .des-navs {
    /* border: 1px solid red; */
    width: 80%;
    margin: 30px auto;
  }
  .destination-info {
    /* border: 1px solid red; */
    width: 100%;
    text-align: center;
  }
  #destination-img {
    width: 50%;
    margin-bottom: 50px;
  }
  /* .destination-img img */
  .des-distance-time {
    display: flex !important;
    margin: 10px auto;
  }
  .des-overview {
    /* border: 1px solid red; */
    margin-bottom: 40px;
    padding-left: 30px;
  }
}
</style>
