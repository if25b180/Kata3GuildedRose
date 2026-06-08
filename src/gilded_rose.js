function Item(name, sell_in, quality) {
  this.name = name;
  this.sell_in = sell_in;
  this.quality = quality;
}

let items = [];
function reset_items() {
  items = [];

  /* 0 */ items.push(new Item('+5 Dexterity Vest', 10, 20));
  /* 1 */ items.push(new Item('Aged Brie', 2, 0));
  /* 2 */ items.push(new Item('Elixir of the Mongoose', 5, 7));
  /* 3 */ items.push(new Item('Sulfuras, Hand of Ragnaros', 0, 80));
  /* 4 */ items.push(new Item('Backstage passes to a TAFKAL80ETC concert', 15, 20));
  /* 5 */ items.push(new Item('Conjured Mana Cake', 3, 6));
}
reset_items();

function clamp(value, min, max) {
  if (value < min) {
    return min;
  }

  if (value > max) {
    return max;
  }

  return value;
}

// TODO: "Conjured" items degrade in Quality twice as fast as normal items
function update_quality() {
  for (var i = 0; i < items.length; i++) {
    update_item_quality(items[i]);
  }
}

function update_item_quality(item) {
  let min_quality = 0;
  let max_quality = 50;

  switch (item.name) {
    case 'Sulfuras, Hand of Ragnaros':
      return;

    case 'Aged Brie':
      item.quality += 1;
      break;
      
    case 'Backstage passes to a TAFKAL80ETC concert':
      item.quality +=
        1 + (item.sell_in < 11) + (item.sell_in < 6);
      break;

    default:
      item.quality -= 1;
  }

  item.sell_in -= 1;

  if (item.sell_in < 0) {
    switch (item.name) {
      case 'Aged Brie':
        item.quality += 1;
        break;

      case 'Backstage passes to a TAFKAL80ETC concert':
        item.quality = 0;
        break;

      default:
        item.quality -= 1;
    }
  }

  item.quality = clamp(item.quality, min_quality, max_quality);

  /*
  if (item.name != 'Aged Brie' && item.name != 'Backstage passes to a TAFKAL80ETC concert') {
    if (item.quality > 0) {
      if (item.name != 'Sulfuras, Hand of Ragnaros') {
        item.quality -= 1;
      }
    }
  } else {
    if (item.quality < 50) {
      item.quality += 1
      if (item.name == 'Backstage passes to a TAFKAL80ETC concert') {
        if (item.sell_in < 11) {
          if (item.quality < 50) {
            item.quality += 1;
          }
        }
        if (item.sell_in < 6) {
          if (item.quality < 50) {
            item.quality += 1;
          }
        }
      }
    }
  }
  
  if (item.name != 'Sulfuras, Hand of Ragnaros') {
    item.sell_in -= 1;
  }

  if (item.sell_in < 0) {
    if (item.name != 'Aged Brie') {
      if (item.name != 'Backstage passes to a TAFKAL80ETC concert') {
        if (item.quality > 0) {
          if (item.name != 'Sulfuras, Hand of Ragnaros') {
            item.quality -= 1;
          }
        }
      } else {
        item.quality = 0;
      }
    } else {
      if (item.quality < 50) {
        item.quality += 1;
      }
    }
  }
  */
}