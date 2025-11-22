function ProductCard(Props) {
    return(
    <div class="card">


  <div class="card-body">

    <h5 class="card-title">{Props.title}</h5>
    <h6 >{Props.description1}</h6>
      <img src={Props.imgsrc} class="card-img-top" alt="..."/>
     <h5> Price: {Props.price}</h5>
    <p class="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
    <a href="https://www.sreedharscce.com/" class="btn btn-primary">Go somewhere</a>
    <button  type="button" class="btn btn-primary">Primary</button>
    <a href="https://www.sreedharscce.com/" class="btn btn-primary">Click Here</a> 
  </div>
</div>)
}
export default ProductCard