<template>
    <div class="home">
    <nav-bar active="home"/>
    <div class="home-content text-light d-flex">
      <div class="left">
        <p class="que">So, you want to travel to</p>
        <p class="ans">Space</p>
        <p class="message">
          Let’s face it; if you want to go to space, you might as well genuinely
          go to outer space and not hover kind of on the edge of it. Well sit
          back, and relax because we’ll give you a truly out of this world
          experience!
        </p>
      </div>
      <div class="right">Explore</div>
    </div>
    </div>
</template>

<script>
    export default {
        
    }
</script>

<style  scoped>

.home {
  background-image: url(/src/assets/home/background-home-desktop.jpg);
  height: 100vh;
}

.home-content{
    justify-content: space-between;
    width: 75%;
    /* background-color: #1C273B; */
    margin: 120px auto;
}
.home-content .left {
   width: 50%;
}
.que{
    text-transform: uppercase;
    font-weight: 200;
}
.ans{
    font-size: 65px;
    text-transform: uppercase;
    letter-spacing: 10px;
    font-family: Bellefair;
}
.message{
    opacity: 0.5;
}
.home-content .right{
    height: 200px;
    width: 200px;
    display: flex;
    justify-content: center;
    align-items: center;
    color: #1C273B;
    text-transform: uppercase;
    font-weight: 500;
    border-radius: 50%;
    background-color: #fff;
    cursor: pointer;
    transition: all .3s;
}
.home-content .right:hover{
    box-shadow: 0px 0px 10px 30px #ffffff2f;
}
@media screen and (max-width: 500px) {
    .home{
        height: 130vh;
    }
     .home-content{
        display: block !important;
        width: 90%;
        justify-content: center !important;
        margin: 30px auto;
        /* border: 1px solid red; */
    }
    .home-content .left{
        width: 90%;
        text-align: center;
        margin: 10px auto;
    }
    .home-content .right{
        margin: 20px auto;
    }
}
</style>