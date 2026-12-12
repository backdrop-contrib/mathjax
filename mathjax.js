/**
 * @file
 * JavaScript file for the MathJax module.
 */

/**
 * Typeset MathJax if ajax executes.
 */
Backdrop.behaviors.mathjaxBehavior = {
  attach: function (context, settings) {
    jQuery(document).off('ajaxComplete.mathjax').on('ajaxComplete.mathjax', function () {
      if (typeof MathJax !== 'undefined' && MathJax.Hub) {
        MathJax.Hub.Queue(['Typeset', MathJax.Hub]);
      }
    });
  }
};
