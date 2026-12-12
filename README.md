Mathjax
=======

This module integrates the MathJax library into your Backdrop site. MathJax is the
modern JavaScript-based LaTeX rendering solution for the Internet.

Installation
------------

### Using the MathJax CDN (recommended)

1. Install and enable this module.

2. Add the MathJax filter to an existing or new text format under 
   Administration >> Configuration >> Text Formats. Put the MathJax filter at
   the bottom of the "Filter processing order".

3. Test it by adding a LaTeX formula between '$' in any node body (for example: 
   $2 + 2 = 4$). Select the body text format you configured on the Text Formats
   administration screen.


### Using a local copy of MathJax (relies on libraries module)

1. Install and enable this module.

2. Install and enable the ["libraries" module](https://github.com/backdrop-contrib/libraries).

3. Install the third-party MathJax software:
     Download the complete MathJax 2.7.9 distribution, including extensions/Safe.js.
     MathJax 3 and 4 are not compatible with this module.
     Un-archive it into your "libraries" directory.
     You may need to create the "libraries" directory first.
     Rename it to "mathjax" (lower case).

Security update
---------------

After replacing the module files:

1. Run update.php to migrate legacy settings to native Backdrop configuration.
2. Check Administration > Reports > Status report.
3. Review and save Administration > Configuration > Content > MathJax.
4. If using a local library, install the complete MathJax 2.7.9 distribution.
5. Review custom JavaScript and any theme/module scripts that configure MathJax.

The default CDN is HTTPS cdnjs with MathJax pinned to 2.7.9. Retired
cdn.mathjax.org URLs are migrated while preserving configuration names and query
parameters. Other HTTPS MathJax.js URLs are retained and receive the Safe config.
The module also adds Safe at the end of configuration, without discarding custom
extensions, and restricts unsafe URL protocols. Unsupported CDN loaders and local
libraries missing Safe.js are not loaded. This intentionally stops rendering
until those settings are corrected.

Only trusted administrators should have the administer mathjax permission:
custom configuration is executable JavaScript. Arbitrary startup hooks cannot be
verified by the server and must not disable Safe or relax its restrictions.
Custom CDN URLs must serve MathJax 2.7.9; a URL alone cannot prove the library
version or contents. MathJax 3/4 require a separate integration update.

Safe mode limits potentially dangerous TeX/MathML features. It does not replace
Backdrop HTML filtering: keep the HTML filter enabled for untrusted authors and
place the MathJax filter last. Review any public content forms and comments that
accept mathematics.

Safe mode keeps a link only when its URL starts with an allowed protocol, http
or https. Links with no protocol render as plain text. Write the scheme out when
the link should be kept.


Issues
------

Report issues at https://github.com/backdrop-contrib/mathjax/issues.


Current Maintainer
------------------

- Seeking maintainers


Credits
-------

- Former Backdrop Maintainer [Roberto Scalas](https://github.com/rscalas/)
- Drupal maintainer 2014: [P. Magunia](https://www.drupal.org/u/pmagunia)
- Drupal maintainer 2013: [cilefen](https://drupal.org/u/cilefen)
- Original Drupal author [Thomas Julou](http://drupal.org/user/273952)
- MathJax: https://www.mathjax.org


License
-------
This project is GPL v2 software. See the LICENSE.txt file in this directory for
complete text.
