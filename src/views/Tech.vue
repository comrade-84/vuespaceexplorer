<template>
    <div class="tech">
<nav-bar active="tech" />
<div class="tech-data">
        <p  class="container message"><span class="num">03</span> Space launch 101</p>
        <div class="tech-contents">
            <div class="tabs">
                <div v-for="(value, index) in techData" :key="value" id="tech1" class="tab" :class="{active: selected === index}" @click="selectTech(index)">{{ index + 1 }}</div>
            </div>
            <div class="tech-info">
                <h2 class="title fs-4">{{ titleEl }}</h2>
                <div class="name fs-1">{{ techData[selected].name }}</div>
              <div class="info">{{ techData[selected].description }}</div>
            </div>
            <div class="imgss" id="tech-image">
              <img  class="tech-image" :src="techData[selected].images.portrait" alt="">
            </div>
        </div>
      </div>
    </div>
</template>

<script>
import data from '../assets/data.json'
    export default {
        data(){
            return{
                techData : data.technology,
                selected: 0,
                titleEl : 'the terminologies'
            }
        },
        methods:{
            selectTech(index) {
                this.selected =  index 
            }
        }
    }
</script>

<style scoped>
.tech {
  background-image: url(/src/assets/technology/background-technology-desktop.jpg);
  height: 100vh;
}
.tab {
  height: 60px;
  width: 60px;
  background-color: transparent;
  border: 1px solid #fff;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-top: 20px;
  transition: all 0.5s;
  color: #fff;
  cursor: pointer;
}

.tab:hover {
  background-color: #fff;
  color: #1c273b;
  font-weight: 600;
}
.tab.active {
  background-color: #fff;
  color: #1c273b;
  font-weight: 600;
}
.tech-contents{
    display: flex;
    width: 80%;
    align-items: center;
    margin: 10px auto;
    gap: 30px;
    color: #fff;
}
.tech-info{
    /* border: 1px solid red; */
    width:40%;
}
.title{
 text-transform: uppercase;
 font-weight: 300;
}
.name{
    text-transform: uppercase;
}
#tech-image{
    width: 40%;
}
#tech-image .tech-image{
    width: 100%;
}

@media screen and (max-width:500px) {
    .tech{
        height: auto;
    }
    .tech-contents {
    flex-direction: column;
    text-align: center;
    width: 100%;
  }

  #tech-image {
    width: 100%; /* Adjust image size for smaller screens */
    margin-bottom: 20px;
    order: 1;
  }
  .message {
    text-align: center;
  }
  .tabs {
    display: flex;
    gap: 20px;
    /* flex-direction: column; */
    order: 2;
  }

  .tech-info {
    width: 90%;
    order: 3;

    /* Adjust info width */
  }

  .tab {
    margin: 10px auto; /* Center tabs */
  }
  .tech-image {
    width: 100% !important;
  }
}
</style>