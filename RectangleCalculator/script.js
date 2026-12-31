const rectangle = {
  lenghth : 10,
  breadth : 5,

  calculateArea : function(){
    return this.lenghth*this.breadth;
  },

  calculatePerimeter : function(){
    return 2*(this.lenghth+this.breadth);
  }
};

console.log("Area:", rectangle.calculateArea());
console.log("Perimeter:", rectangle.calculatePerimeter());

