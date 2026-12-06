const express = require('express')
const router = express.Router()

const recipes = require('../../../data/recipes.json')

router.get('/', (req, res) => {
  const list = recipes.map(({ id, title, image, prepTime, difficulty }) => {
    return { id, title, image, prepTime, difficulty }
  })
  res.json(list)
})


router.post('/recipe/add', (req, res) => {
  const newRecipe = req.body
  newRecipe.id = recipes.length + 1
  recipes.push(newRecipe)
  res.json(newRecipe)
})


router.get('/recipe/:id', (req, res) => {
  const recipe = recipes.find(recipe => recipe.id === parseInt(req.params.id))
  res.json(recipe)
})

module.exports = router