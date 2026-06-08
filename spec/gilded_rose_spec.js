describe("Gilded Rose", function() {
  let testables = {
    dexterity_vest: 0,
    aged_brie: 1,
    elixir: 2,
    sulfuras: 3,
    backstage_pass: 4,
    conjured_mana_cake: 5
  };

  beforeEach(function() {
    reset_items();
  });

  it("should have item quality 1 for aged brie", function() {
    update_quality();
    expect(items[testables.aged_brie].quality).toEqual(1);
  });

  it("should have item quality 0 after updating quality 21 times for dexterity vest", function() {
    for (let i = 0; i < 21; i++) {
      update_quality();
    }

    expect(items[testables.dexterity_vest].quality).toEqual(0);
  });

  it("should have item quality 50 after updating quality 51 times for aged brie", function() {
    for (let i = 0; i < 51; i++) {
      update_quality();
    }

    expect(items[testables.aged_brie].quality).toEqual(50);
  });

  it("should have item quality 80 for sulfuras even after updating quality 100 times", function() {
    for (let i = 0; i < 100; i++) {
      update_quality();
    }

    expect(items[testables.sulfuras].quality).toEqual(80);
  });

  it("should have sell_in 0 for sulfuras even after updating 100 times", function() {
    for (let i = 0; i < 100; i++) {
      update_quality();
    }

    expect(items[testables.sulfuras].sell_in).toEqual(0);
  });

  it("should have quality 4 after updating 3 times for aged brie", function () {
    for (let i = 0; i < 3; i++) {
      update_quality();
    }

    expect(items[testables.aged_brie].quality).toEqual(4);
  });

  it("should have quality 2 after updating 2 times for conjured mana cake", function() {
    for (let i = 0; i < 2; i++) {
      update_quality();
    }

    expect(items[testables.conjured_mana_cake].quality).toEqual(2);
  });
});
