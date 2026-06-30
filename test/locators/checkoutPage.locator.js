const CHECKOUT_LOCATORS = {
  selectors: {
    checkoutButton: {
      type: 'id',
      value: 'checkout'
    },

    firstNameInput: {
      type: 'id',
      value: 'first-name'
    },

    lastNameInput: {
      type: 'id',
      value: 'last-name'
    },

    postalCodeInput: {
      type: 'id',
      value: 'postal-code'
    },

    continueButton: {
      type: 'id',
      value: 'continue'
    },

    overviewTitle: {
      type: 'className',
      value: 'title'
    }
  }
};

module.exports = CHECKOUT_LOCATORS;