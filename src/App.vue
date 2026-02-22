<script setup>
import { RouterLink, RouterView } from 'vue-router'
</script>

<template>
  <nav class="navbar navbar-expand-lg navbar-dark" style="background: linear-gradient(135deg, #6B3FA0, #4A90D9);">
    <div class="container">
      <span class="navbar-brand fw-bold"> Sistema de Inscripción</span>
      <div class="navbar-nav">
        <RouterLink class="nav-link text-white" to="/">Formulario</RouterLink>
        <RouterLink class="nav-link text-white" to="/listado">Listado</RouterLink>
      </div>
    </div>
  </nav>
  <RouterView />
</template>

<style>
body {
  background: linear-gradient(135deg, #4A90D9, #6B3FA0);
  min-height: 100vh;
}

.card {
  border-radius: 20px !important;
  border: none !important;
  box-shadow: 0 8px 32px rgba(0,0,0,0.2) !important;
}

h2 {
  color: #ffffff !important;
}

h5 {
  color: #6B3FA0 !important;
}

.btn-primary {
  background: linear-gradient(135deg, #6B3FA0, #4A90D9) !important;
  border: none !important;
  border-radius: 25px !important;
  padding: 10px 40px !important;
}

.form-control, .form-select {
  border-radius: 25px !important;
  border: 1px solid #D8BFD8 !important;
  padding-left: 15px !important;
}

.table-primary {
  background: linear-gradient(135deg, #6B3FA0, #4A90D9) !important;
  color: white !important;
}

.navbar-brand {
  font-size: 1.3rem;
}
</style>