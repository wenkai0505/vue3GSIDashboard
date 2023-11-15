<template>
  <section id="set-33" class="afterlogin_bg">
    <TopBar />
    <div class="af-wrap">
      <div class="container-fluid">
        <div class="sidepanel_content_profile">
          <div class="col-12 af-tab-dwn">
            <div class="af-tab-dwn-mn">
              <ul>
                <li>
                  <a href="profile.html" class="active"
                    ><img src="src/assets/images/common/user.svg" alt="" />
                    Profile</a
                  >
                </li>
                <li>
                  <a href="bank.html"
                    ><img
                      src="src/assets/images/common/bank-building.svg"
                      alt=""
                    />
                    Bank Detail</a
                  >
                </li>
                <li>
                  <a href="changepassword.html"
                    ><img
                      src="src/assets/images/common/lock.svg"
                      alt=""
                    />Change Password</a
                  >
                </li>
                <li>
                  <a href="msg.html"
                    ><img
                      src="src/assets/images/common/mail-inbox-app.svg"
                      alt=""
                    />Inbox</a
                  >
                </li>
              </ul>
            </div>
          </div>
          <div class="af-in-content">
            <div class="af-in-content-all">
              <h4>Update your account details.</h4>
              <div class="form-group">
                <div class="form-item">
                  <label class="form-style-lb">USERNAME</label>
                  <input
                    type="text"
                    class="form-style-m"
                    id="t_bank_name"
                    value="-"
                  />
                </div>
                <div class="form-item">
                  <label class="form-style-lb">FULL NAME</label>
                  <input type="text" class="form-style-m" value="-" />
                </div>
                <div class="form-item">
                  <label class="form-style-lb">EMAIL</label>
                  <input type="text" class="form-style-m" value="-" />
                </div>
                <div class="form-item">
                  <label class="form-style-lb">CONTACT NO.</label>
                  <input type="text" class="form-style-m" value="-" />
                </div>
                <div class="form-item">
                  <label class="form-style-lb">GENDER</label>
                  <select class="form-style-m">
                    <option selected="">Female</option>
                    <option value="1">Male</option>
                  </select>
                </div>
                <div class="form-item">
                  <label class="form-style-lb">BIRTH DATE</label>
                  <input class="form-style-m" />
                </div>
              </div>
              <div class="btn-all-af-2">
                <div class="offset-md-3">
                  <button class="submit_btn">SUBMIT</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<script>
import { defineComponent, defineAsyncComponent } from 'vue';
import { useQuasar } from 'quasar';
import { ref } from 'vue';

export default defineComponent({
  name: 'MemberCenter',
  components: {
    TopBar: defineAsyncComponent(() => import('./component/TopBar.vue')),
  },
  setup() {
    return {};
  },
  mounted() {
    console.log('mounted');
  },
});
</script>

<style lang="scss" scoped></style>
