/*   
COPYRIGHT EC-SERVER ALL RIGHT RESERVED
Author : Carl 
$Id: cl_vartype.js,v 1.2 2007/01/22 07:18:34 majiayue Exp $

Description : Check Variable Type
     Copy right  : wjg
     Last Modify : 2000/9/30
*/
function cl_isInteger(p_in) {
   var p_val = p_in.toString();
   for(var i=0;i<p_val.length; i++)  {
       var oneChar = p_val.charAt(i);
       if(i==0 && oneChar =="-")       continue;
       if(oneChar<"0" || oneChar>"9")  return false;
   }
   return true;
}

function cl_isPosInteger(p_in) {
   var p_val = p_in.toString();
   for(var i=0;i<p_val.length; i++)  {
       var oneChar = p_val.charAt(i);
       if(oneChar<"0" || oneChar>"9")  return false;
   }
   return true;
}

function cl_isEmpty(p_in) {
   if(p_in == null || p_in=="")  return true;
   p_val = cl_trim(p_in);
   if(p_val.length==0) return true;
   return false;
}
function cl_isEmail(str){ 
   var reg = new RegExp("^[_\.0-9a-zA-Z-]+@([0-9a-zA-Z-]+\.)+[a-zA-Z]{2,3}$"); 
   if(str.search(reg)!=-1)
      return true;
   else 
      return false; 
}
