import React from 'react'
import "bootstrap/dist/css/bootstrap.min.css";

const Loading = () => {
  return (
    <div className="d-flex justify-content-center my-3">
   <div class="spinner-border text-info" role="status">
  <span class="visually-hidden">Loading...</span>
</div>
    </div>
  );
};




export default Loading;