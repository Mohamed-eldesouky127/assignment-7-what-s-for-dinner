const meals = [
 {id:1,name:"Chicken Stir-Fry",category:"Asian",difficulty:"Easy",description:"Quick and healthy stir-fry with colorful vegetables",prepTime:15,cookTime:15,servings:4,rating:4.5,reviews:324,favorite:false,image:"https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=1000&q=85",ingredients:["500g chicken breast, sliced","2 bell peppers, sliced","1 broccoli head, florets","2 carrots, julienned","3 tablespoons soy sauce","2 tablespoons oyster sauce","1 tablespoon sesame oil","2 cloves garlic, minced","Fresh ginger, grated"],instructions:["Slice the chicken and vegetables into evenly sized pieces.","Heat sesame oil in a large pan over medium-high heat.","Add garlic and ginger, then cook briefly until fragrant.","Add chicken and cook until golden and fully cooked.","Add vegetables and stir-fry until just tender.","Pour in sauces, toss everything together, and serve warm."],nutrition:{Calories:"320 kcal",Protein:"34 g",Carbs:"18 g",Fat:"12 g"},tips:["Cut all vegetables before you start cooking so the stir-fry moves quickly.","Keep the pan hot and avoid overcrowding it.","Serve with rice or noodles for a complete meal."]},
 {id:2,name:"Classic Pancakes",category:"Breakfast",difficulty:"Easy",description:"Fluffy golden pancakes for a lovely morning",prepTime:10,cookTime:15,servings:3,rating:4.8,reviews:218,favorite:true,image:"https://images.unsplash.com/photo-1528207776546-365bb710ee93?auto=format&fit=crop&w=1000&q=85",ingredients:["1 cup all-purpose flour","1 tablespoon sugar","1 teaspoon baking powder","1 egg","3/4 cup milk","2 tablespoons melted butter","A pinch of salt"],instructions:["Whisk flour, sugar, baking powder, and salt in a bowl.","In another bowl, whisk egg, milk, and melted butter.","Combine wet and dry ingredients until just mixed.","Pour small portions onto a lightly greased warm pan.","Flip when bubbles appear and cook until golden.","Serve with fruit or honey."],nutrition:{Calories:"240 kcal",Protein:"7 g",Carbs:"34 g",Fat:"8 g"},tips:["Do not overmix the batter; a few small lumps are fine.","Let the batter rest for five minutes before cooking.","Use medium heat for evenly golden pancakes."]},
 {id:3,name:"Mediterranean Salad",category:"Lunch",difficulty:"Easy",description:"Fresh, colorful salad with a bright lemon dressing",prepTime:15,cookTime:0,servings:2,rating:4.7,reviews:156,favorite:false,image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85",ingredients:["2 cups chopped lettuce","1 cucumber, diced","2 tomatoes, chopped","1/2 red onion, sliced","1/3 cup feta cheese","2 tablespoons olive oil","1 tablespoon lemon juice","Dried oregano, salt and pepper"],instructions:["Wash and dry all vegetables thoroughly.","Chop the lettuce, cucumber, tomatoes, and onion.","Whisk olive oil, lemon juice, oregano, salt, and pepper.","Combine vegetables in a large serving bowl.","Add feta and drizzle with dressing just before serving."],nutrition:{Calories:"190 kcal",Protein:"6 g",Carbs:"14 g",Fat:"13 g"},tips:["Dry the greens well so the dressing clings to them.","Add the dressing just before serving to keep the salad crisp.","Try olives or chickpeas for extra flavor."]},
 {id:4,name:"Creamy Tomato Pasta",category:"Dinner",difficulty:"Medium",description:"Comforting pasta in a creamy tomato and garlic sauce",prepTime:10,cookTime:20,servings:4,rating:4.6,reviews:190,favorite:false,image:"https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1000&q=85",ingredients:["300g pasta","2 tablespoons olive oil","3 cloves garlic, minced","1 cup tomato passata","1/2 cup cooking cream","1/3 cup grated parmesan","Fresh basil","Salt and black pepper"],instructions:["Cook pasta in salted boiling water until al dente.","Warm olive oil in a pan and gently cook the garlic.","Add tomato passata and simmer for five minutes.","Stir in cream, parmesan, salt, and pepper.","Add drained pasta and toss until coated.","Finish with fresh basil and serve."],nutrition:{Calories:"410 kcal",Protein:"14 g",Carbs:"58 g",Fat:"14 g"},tips:["Save a little pasta water to loosen the sauce if needed.","Add parmesan gradually for a smooth sauce.","Cook pasta one minute less than the package suggests before tossing in sauce."]},
 {id:5,name:"Egyptian Koshari",category:"Lunch",difficulty:"Medium",description:"A beloved Egyptian mix of rice, lentils, pasta and tomato sauce",prepTime:20,cookTime:40,servings:5,rating:4.9,reviews:402,favorite:true,image:"https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=1000&q=85",ingredients:["1 cup rice","1 cup brown lentils","1 cup small pasta","1/2 cup vermicelli","2 onions, thinly sliced","2 cups tomato sauce","2 cloves garlic","Vinegar, cumin, salt and pepper"],instructions:["Rinse lentils and simmer in water until nearly tender.","Cook rice with vermicelli until fluffy.","Boil pasta separately, then drain.","Fry onions until crisp and golden.","Prepare a tomato sauce with garlic, vinegar, and spices.","Layer rice, lentils, and pasta; top with sauce and crispy onions."],nutrition:{Calories:"520 kcal",Protein:"17 g",Carbs:"91 g",Fat:"9 g"},tips:["Keep the crispy onions separate until serving.","Prepare the tomato sauce with a little vinegar for a classic tang.","Arrange each layer separately for the best texture."]},
 {id:6,name:"Grilled Chicken",category:"Dinner",difficulty:"Medium",description:"Juicy lemon and herb chicken with a simple marinade",prepTime:15,cookTime:25,servings:4,rating:4.8,reviews:275,favorite:false,image:"https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=1000&q=85",ingredients:["4 chicken breast fillets","2 tablespoons olive oil","Juice of 1 lemon","2 cloves garlic, crushed","1 teaspoon paprika","1 teaspoon dried oregano","Salt and black pepper"],instructions:["Mix olive oil, lemon juice, garlic, paprika, oregano, salt, and pepper.","Coat chicken with the marinade.","Let it rest in the refrigerator for at least 20 minutes.","Cook on a preheated grill or pan until safely cooked through.","Rest briefly before slicing and serving."],nutrition:{Calories:"290 kcal",Protein:"42 g",Carbs:"2 g",Fat:"11 g"},tips:["Pound thicker parts gently for more even cooking.","Use a food thermometer to check that chicken reaches a safe internal temperature.","Allow the chicken to rest before slicing."]}
];

let currentMeal = meals[0];
let activeTab = "ingredients";
let history = [];

function showToast(message){
 const toast=document.getElementById("toast");toast.textContent=message;toast.classList.add("show");
 setTimeout(()=>toast.classList.remove("show"),2200);
}
function renderMeal(meal){
 if(!meal)return;
 currentMeal=meal;
 history.unshift(meal.id);history=[...new Set(history)].slice(0,8);
 document.getElementById("mealImage").src=meal.image;
 document.getElementById("mealImage").alt=meal.name;
 document.getElementById("rating").textContent=meal.rating ?? "New";
 document.getElementById("reviews").textContent=`(${meal.reviews ?? 0} reviews)`;
 document.getElementById("difficulty").textContent=meal.difficulty;
 document.getElementById("category").textContent=meal.category;
 document.getElementById("mealName").textContent=meal.name;
 document.getElementById("description").textContent=meal.description;
 document.getElementById("prepTime").textContent=`${meal.prepTime} min`;
 document.getElementById("cookTime").textContent=`${meal.cookTime} min`;
 document.getElementById("servings").textContent=`${meal.servings} people`;
 document.getElementById("favoriteBtn").classList.toggle("active",meal.favorite);
 renderTab();renderHistory();
}
function switchTab(tab){
 activeTab=tab;
 document.querySelectorAll(".tab").forEach(btn=>btn.classList.toggle("active",btn.dataset.tab===tab));
 renderTab();
}
function renderTab(){
 const box=document.getElementById("tabContent");
 if(activeTab==="ingredients"){
  box.innerHTML=currentMeal.ingredients.map((item,index)=>`<div class="ingredient"><span class="number">${index+1}</span><span>${escapeHTML(item)}</span></div>`).join("");
 }else if(activeTab==="instructions"){
  box.innerHTML=currentMeal.instructions.map((item,index)=>`<div class="instruction"><span class="number">${index+1}</span><span>${escapeHTML(item)}</span></div>`).join("");
 }else if(activeTab==="nutrition"){
  box.innerHTML=`<div class="nutrition-grid">${Object.entries(currentMeal.nutrition).map(([key,value])=>`<div class="nutrition-item"><b>${escapeHTML(value)}</b><span>${escapeHTML(key)}</span></div>`).join("")}</div><p style="font-size:11px;color:#8a909b">Nutrition values are estimates per serving.</p>`;
 }else{
  box.innerHTML=currentMeal.tips.map(tip=>`<div class="tip">💡 ${escapeHTML(tip)}</div>`).join("");
 }
}
function randomMeal(){
 if(meals.length<2){showToast("Add more recipes to explore!");return}
 let randomIndex=Math.floor(Math.random()*meals.length);
 if(meals[randomIndex].id===currentMeal.id)randomIndex=(randomIndex+1)%meals.length;
 renderMeal(meals[randomIndex]);switchTab("ingredients");
}
function toggleFavorite(){
 currentMeal.favorite=!currentMeal.favorite;
 document.getElementById("favoriteBtn").classList.toggle("active",currentMeal.favorite);
 showToast(currentMeal.favorite?"Added to favorites":"Removed from favorites");
}
function showFavorites(){
 const favorites=meals.filter(meal=>meal.favorite);
 if(!favorites.length){showToast("You don't have favorite recipes yet.");return}
 const names=favorites.map((meal,index)=>`${index+1}. ${meal.name}`).join("\n");
 const chosen=prompt("Your favorite recipes:\n"+names+"\n\nEnter a recipe number to open it:");
 const index=Number(chosen)-1;
 if(Number.isInteger(index)&&favorites[index])renderMeal(favorites[index]);
}
function toggleHistory(){
 const panel=document.getElementById("historyPanel");
 panel.classList.toggle("open");renderHistory();
}
function renderHistory(){
 document.getElementById("historyList").innerHTML=history.map(id=>{
  const meal=meals.find(item=>item.id===id);
  return meal?`<div class="history-item"><a href="#" onclick="openHistoryMeal(${id});return false" style="color:inherit;text-decoration:none">${escapeHTML(meal.name)} →</a></div>`:"";
 }).join("")||"<p style='color:#8a909b'>Your viewed recipes will appear here.</p>";
}
function openHistoryMeal(id){const meal=meals.find(item=>item.id===id);if(meal){renderMeal(meal);document.getElementById("historyPanel").classList.remove("open")}}
function shareRecipe(){
 const text=`Try this recipe: ${currentMeal.name} — ${currentMeal.description}`;
 if(navigator.clipboard){navigator.clipboard.writeText(text).then(()=>showToast("Recipe details copied!")).catch(()=>showToast(text))}
 else showToast(text);
}
function openAddModal(){document.getElementById("addModal").classList.add("show")}
function closeAddModal(){document.getElementById("addModal").classList.remove("show")}
function addRecipe(){
 const name=document.getElementById("newName").value.trim();
 const category=document.getElementById("newCategory").value;
 const difficulty=document.getElementById("newDifficulty").value;
 const prepTime=Number(document.getElementById("newTime").value);
 const ingredients=document.getElementById("newIngredients").value.split(",").map(x=>x.trim()).filter(Boolean);
 if(!name||!Number.isFinite(prepTime)||prepTime<1||!ingredients.length){showToast("Please complete all recipe details.");return}
 const recipe={id:Math.max(...meals.map(m=>m.id))+1,name,category,difficulty,description:"A homemade recipe added to your collection",prepTime,cookTime:0,servings:2,rating:"New",reviews:0,favorite:false,image:"https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=1000&q=85",ingredients,instructions:["Prepare all ingredients.","Cook and combine the ingredients as desired.","Serve and enjoy!"],nutrition:{Calories:"Not set",Protein:"Not set",Carbs:"Not set",Fat:"Not set"},tips:["Adjust seasoning to your taste."]};
 meals.push(recipe);closeAddModal();renderMeal(recipe);showToast("Recipe added successfully!");
 document.getElementById("newName").value="";document.getElementById("newIngredients").value="";
}
function escapeHTML(value){
 return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
renderMeal(currentMeal);
