function calculateDiet() {
    var mealType, portionSize, portionName, calorieRange

    mealType = (document.getElementById("meal").value);
    portionSize = (document.getElementById("size").value);
 
    switch (mealType) {
        case "1":
            mealType = "BREAKFAST";
                if (portionSize === "1") {
                    portionName  = "LIGHT";
                    calorieRange = "300 - 400 kcal";
                } 
                else if (portionSize === "2") {
                    portionName = "STANDARD";
                    calorieRange = "400 - 600 kcal";
                } 
                else if (portionSize === "3") {
                    portionName = "LARGE";
                    calorieRange = "600 - 800 kcal";
                }
                break;
        
        case "2":
            mealType = "LUNCH";
                if (portionSize === "1") {
                    portionName = "LIGHT";
                    calorieRange = "500 - 700 kcal";
                } 
                else if (portionSize === "2") {
                    portionName = "STANDARD";
                    calorieRange = "700 - 900 kcal";
                } 
                else if (portionSize === "3") {
                    portionName = "LARGE";
                    calorieRange = "900 - 1200 kcal";
                }
                break;

        case "3":
            mealType = "DINNER";
                if (portionSize === "1") {
                    portionName = "LIGHT";
                    calorieRange = "400 - 600 kcal";
                } 
                else if (portionSize === "2") {
                    portionName = "STANDARD";
                    calorieRange = "600 - 800 kcal";
                } 
                else if (portionSize === "3") {
                    portionName = "LARGE";
                    calorieRange = "800 - 1000 kcal";
                }
                break;

        case "4":
            mealType = "SNACK";
                if (portionSize === "1") {
                    portionName = "LIGHT";
                    calorieRange = "150 - 250 kcal";
                } 
                else if (portionSize === "2") {
                    portionName = "STANDARD";
                    calorieRange = "250 - 400 kcal";
                } 
                else if (portionSize === "3") {
                    portionName = "LARGE";
                    calorieRange = "400 - 600 kcal";
                }
                break;
    }
    

    document.getElementById("name").innerHTML =
        "<h2>MEAL TYPE</h2>" +
        mealType;

    document.getElementById("portion").innerHTML =
        "<h2>PORTION SIZE</h2>" +
        portionName;

    document.getElementById("calories").innerHTML =
        "<h2>CALORIE RANGE</h2>" +
        "The approximate calorie range is: " + calorieRange;
}
