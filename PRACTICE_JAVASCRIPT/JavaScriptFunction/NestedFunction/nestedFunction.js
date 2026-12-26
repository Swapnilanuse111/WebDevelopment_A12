/*
Nested Function In JavaScript
    1.Unrecommended Aprroch
    2.Recommended Approch
    */
//1.Unrecommended Aprroch
function greatGrandFatherFunction(){
    console.log("Great Grand Father Function");
    function grandFatherFunction(){
        console.log("Grand Father Function");
        function fatherFunction(){
            console.log("Father Function");
            function greatGrandChildFunction(){
                console.log("Great Child Function");
                function grandChildFunction(){
                    console.log("Grand Child Function");
                    function childFunction(){
                        console.log("ChildFunction");
                    }
                    childFunction();
                }
                grandChildFunction();
            }
            greatGrandChildFunction();
        }
        fatherFunction();
    }
    grandFatherFunction();
}
greatGrandFatherFunction();


// 2.Recommended Approch

function greatGrandFatherFunction(){
    console.log("Great Grand Father Function");
    function grandFatherFunction(){
        console.log("Grand Father Function");
        function fatherFunction(){
            console.log("Father Function");
            function greatGrandChildFunction(){
                console.log("Great Child Function");
                function grandChildFunction(){
                    console.log("Grand Child Function");
                    function childFunction(){
                        console.log("ChildFunction");
                    }
                    return childFunction();
                }
                return grandChildFunction();
            }
            return greatGrandChildFunction();
        }
        return fatherFunction();
    }
    return grandFatherFunction();
}
const greatGrandFatherFunction=greatGrandFatherFunction();
const grandFatherFunction=grandFatherFunction();
const grandChildFunction=grandChildFunction();
const childFunction=childFunction();





