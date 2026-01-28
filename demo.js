<script>
        let heading=document.getElementById("main_heading");  

        console.log(heading);

        function changeheading(){
            heading.textContent="I am Fine";
            document.getElementById("main_heading").style.color="blue";
        }
        function goback(){
         heading.textContent="hello how are you"; 
         heading.style.color="green";  
        }
    </scrip>