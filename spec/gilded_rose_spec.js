describe("Gilded Rose", function() {
  it("should have item quality 1 for aged brie", function() {
    update_quality();
    expect(items[1].quality).toEqual(1);
  });

  it("should have item quality 0 after updating quality 21 times for dexterity vest", function() {
    for (let i = 0; i < 21; i++) {
      update_quality();
    }

    expect(items[0].quality).toEqual(0);
  });

  it("should have item quality 50 after updating quality 51 times for aged brie", function() {
    for (let i = 0; i < 51; i++) {
      update_quality();
    }

    expect(items[1].quality).toEqual(50);
  });
});
