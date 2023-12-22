<template>
  <div class="after-top">
    <div class="container">
      <div class="af-top-tab">
        <ul>
          <li>
            <a href="deposit.html">
              <img src="src/assets/images/common/icon-cashier.svg" alt="" />
              <p>cashier</p>
            </a>
          </li>
          <li>
            <a href="voucher.html"
              ><img src="src/assets/images/common/icon-rewards.svg" alt="" />
              <p>Voucher</p>
            </a>
          </li>
          <li>
            <a href="profile.html" class="active">
              <img src="src/assets/images/common/icon-profile.svg" alt="" />
              <p>PROFILEr</p>
            </a>
          </li>
          <li>
            <a href="history.html"
              ><img src="src/assets/images/common/icon-history.svg" alt="" />
              <p>HISTORY</p>
            </a>
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
  import { defineComponent } from "vue"
  import { ref } from "vue"

  export default defineComponent({
    name: "TopBar",
    setup() {
      const title = ref("test")
      return {
        title
      }
    },
    mounted() {
      console.log("mounted test")
    }
  })
</script>

<style lang="scss" scoped>
  // @import 'src/css/profile.scss';
  .after-top {
    background: #00000096;
    padding: 15px 0px 0px 0px;
  }
  .af-top-tab ul {
    display: flex;
    justify-content: center;
  }
  .af-top-tab ul li {
    width: 200px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  .af-top-tab ul li a {
    width: 200px;
    text-align: center;
    border-bottom: 3px solid #ffcd0000;
  }
  .af-top-tab ul li a img {
    height: 35px;
    filter: brightness(0) invert(1);
  }
  .af-top-tab ul li a p {
    margin: 0px;
    color: #ffffff;
    text-transform: uppercase;
    font-weight: bold;
    margin-top: 5px;
    margin-bottom: 10px;
  }
  .af-top-tab ul li a.active {
    border-bottom: 3px solid #ffcd00;
  }

  @media (max-width: 1023.5px) {
    .after-top {
      display: none;
    }
    .af-top-tab ul li a {
      width: auto;
    }
  }
</style>
