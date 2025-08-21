<template>
  <div class="crew">
    <nav-bar active="crew" />
    <div class="crew-content">
      <p class="message fs-3 container"><span class="num">02</span> Meet Your Crew</p>
      <div class="crew-img-info">
        <div class="info">
          <div class="role fs-3">{{ crewData[selected].role }}</div>
          <div class="name fs-1">{{ crewData[selected].role }}</div>
          <div class="name-info mb-5">{{ crewData[selected].bio }}</div>
          <div class="tabs">
            <div v-for="(crew, index) in crewData"  :key="crew.index"  class="tab" :class="{active: selected === index}" @click="selectCrew(index)"></div>
          </div>
        </div>
        <div class="img">
          <img class="crewImg" :src="crewData[selected].images.png" alt="" />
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
      crewData: data.crew,
      selected: 0,
    }
  },
  methods:{
    selectCrew(index){
        this.selected = index
    }
  }
}
// console.log(this.crewData);
</script>

<style scoped>
.crew {
  background-image: url(/src/assets/crew/background-crew-desktop.jpg);
  height: 100vh;
}
.crew-img-info {
  display: flex;
  width: 70%;
  margin: 20px auto;
  justify-content: center;
  gap: 40px;
  align-items: center;
}
.crew-img-info .img {
  width: 70%;
  /* border: 1px solid red; */
}
.crew-img-info .img img {
  width: 100%;
}
.crew-img-info .info {
  color: #fff;
  margin-top: 90px !important;
}
.role {
  text-transform: uppercase;
  font-weight: 200;
}
.name {
  text-transform: uppercase;
}
.name-info {
  opacity: 0.7;
  line-height: 2;
  width: 85%;
}
.tabs {
  margin-top: 80px !important;
  display: flex;
  gap: 15px;
}
.tab.active {
  background-color: #8d8c8c;
}
.tab {
  cursor: pointer;
  height: 10px;
  width: 10px;
  border-radius: 50%;
  background-color: #fff;
}
.message {
  color: #fff;
  opacity: 1;
  padding-left: 90px !important;
  font-weight: 200 !important;
  text-transform: uppercase;
}
.num {
  opacity: 0.5;
}

@media screen and (max-width: 500px) {
    .crew{
        height: auto;
    }
    .crew-img-info {
        flex-direction: column; /* Stack content vertically */
        text-align: center;
        width: 100%;
    }
    
    .crew-img-info .img {
        width: 80%; /* Adjust image size for smaller screens */
        margin-bottom: 20px;
    }
    
    .crew-img-info .info {
        width: 90%; /* Adjust info width */
        text-align: center;
    }
    
    .tabs {
        justify-content: center; /* Center the tabs */
        margin-top: 40px;
    }
    .message{
        text-align: center;
        padding-left: 10px !important;
    }
    .container{
        margin: 0px !important;
    }
    .name-info{
        margin: 10px auto;
        /* border: 1px solid red; */
    }
}
</style>
