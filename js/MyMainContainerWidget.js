/// FOURJS_START_COPYRIGHT(D,2015)
/// Property of Four Js*
/// (c) Copyright Four Js 2015, 2025. All Rights Reserved.
/// * Trademark of Four Js Development Tools Europe Ltd
///   in the United States and elsewhere
///
/// This file can be modified by licensees according to the
/// product manual.
/// FOURJS_END_COPYRIGHT

"use strict";

modulum('MyMainContainerWidget', ['MainContainerWidget', 'WidgetFactory'],
  function(context, cls) {

    /**
     * @class MyMainContainerWidget
     * @memberOf classes
     * @extends classes.MainContainerWidget
     */
    cls.MyMainContainerWidget = context.oo.Class(cls.MainContainerWidget, function($super) {
      return /** @lends classes.MyMainContainerWidget.prototype */ {
        __name: "MyMainContainerWidget",
        // Even if it's a possible alternative, we prefer not to redefine MainContainerWidget template since it contains all the new UX HTML structure.
        // So we use inherited class MainContainerWidget template and bind ourself over it to insert our header & footer dynamically using JavaScript.
        __templateName: "MainContainerWidget",
        /**
         * My header bar widget
         * @type {classes.MyHeaderBarWidget}
         */
        _headerBarWidget: null,

        /**
         * @inheritDoc
         */
        constructor: function(opts) {
          $super.constructor.call(this, opts);
          // Create my custom header bar widget
          this._headerBarWidget = new cls.MyHeaderBarWidget(opts);
          this._headerBarWidget.setParentWidget(this);
          // insert header & footer in the DOM
          this._addHeader();
          this._addFooter();
        },

        /**
         * @inheritDoc
         */
        destroy: function() {
          if (this._headerBarWidget) {
            this._headerBarWidget.destroy();
            this._headerBarWidget = null;
          }
          $super.destroy.call(this);
        },

        /**
         * Create header bar
         * @private
         */
        _addHeader: function() {
          const header = document.createElement("header");
          header.appendChild(this._headerBarWidget.getElement());
          // Add the header in the DOM before current element
          this.getContainerElement().parentElement.prepend(header);
        },

        /**
         * Create footer bar
         * @private
         */
        _addFooter: function() {
          const footer = document.createElement("footer");
          footer.textContent = "Place your footer here";
          // Add the footer in the DOM after the current element
          this.getContainerElement().parentElement.append(footer);
        },
      };
    });

    /*
     *  This is a sample widget that would replace the default one in GBC
     *  To activate it, please uncomment the line below. This will override
     *  the original widget registration to this one.
     */

    cls.WidgetFactory.registerBuilder('MainContainer', cls.MyMainContainerWidget);
  });
