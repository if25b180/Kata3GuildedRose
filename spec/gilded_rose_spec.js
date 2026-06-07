describe("Gilded Rose", function() {

  it("it should have item quality 1 for aged brie", function() {
    update_quality();
    expect(items[1].quality).toEqual(1);
  });

});
