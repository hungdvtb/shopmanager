<!DOCTYPE html>
<html>
<head>
  <link href="https://fonts.googleapis.com/css?family=Roboto:100,300,400,500,700,900" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/@mdi/font@4.x/css/materialdesignicons.min.css" rel="stylesheet">
  <link href="https://cdn.jsdelivr.net/npm/vuetify@2.x/dist/vuetify.min.css" rel="stylesheet">
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, minimal-ui">
  <title>Quicksales - Crm Login</title>
</head>
<body>
  <div id="app">
    <v-app>
	    <v-container class="fill-height main_content ">
	     <v-card
	        class="mx-auto"
	         
	        min-width="800"
	        outlined
	      >
	        <v-row
	        align="center"
	        justify="center"
	      >
	        <v-col class="text-center" cols="6">

	           <h4>Đăng nhập</h4>
	           <v-card-text>
	            
	           <v-form  method="post"
	            	action="{{ route('login') }}" 
	          	> @csrf
		            <v-text-field
		              type="email" name="email"   outlined
		              label="Tài khoản (Email)"
		              required
		            ></v-text-field>
		            
	            <v-text-field
	               type="password" name="password"  outlined
	               label="Mật khẩu"
	              required
	            ></v-text-field> 
	           
	            <v-btn 
	              color="success" type="submit"
	              class="mr-4" 
	            >
	              Đăng nhập
	            </v-btn> 
	          </v-form>
	      </v-card-text>
	        </v-col>
	        <v-col class="text-center" cols="6">

	           <h4>Đăng ký</h4>
	           <v-card-text>
	            
	           <v-form  method="post"
	            	action="{{ route('register') }}" 
	          	> @csrf
	          		<v-text-field outlined
		              type="text" name="name"  
		              label="Tên người dùng"
		              required
		            ></v-text-field>
		            <v-text-field outlined
		              type="email" name="email" 
		              label="Tài khoản (Email)"
		              required
		            ></v-text-field>
		                <v-text-field outlined
		              type="text" name="telephone" 
		              label="Số điện thoại"
		              required
		            ></v-text-field>
	            <v-text-field
	               type="password" name="password"   outlined
	               label="Mật khẩu"
	              required
	            ></v-text-field> 
	           	<v-text-field
	               type="password" name="password_confirmation"  outlined
	               label="Xác nhận mật khẩu"
	              required
	            ></v-text-field> 
				
	            <v-btn 
	              color="success" type="submit"
	              class="mr-4" 
	            >
	              Đăng ký
	            </v-btn> 
	          </v-form>
	      </v-card-text>
	        </v-col>
	      </v-row>
	    </v-card> 
    </v-container>
  </v-app>
  </div>

  <script src="https://cdn.jsdelivr.net/npm/vue@2.x/dist/vue.js"></script>
  <script src="https://cdn.jsdelivr.net/npm/vuetify@2.x/dist/vuetify.js"></script>
  <script>
    new Vue({
      el: '#app',
      vuetify: new Vuetify(),
    })
  </script>
  <style type="text/css">
  .main_content{
    background: url('https://assets.new.siemens.com/siemens/assets/api/uuid:2ad4b0cae074b2bfaafc7d5ecea48d32d346015f/width:1125/quality:high/serverraum-v02.gif') no-repeat;
  background-size: cover;
  height: 100vh;
  max-width: 100%;

  }
</style>
</body>
</html>