-- Preserve Markdown image descriptions as explicit HTML alt text.
-- Quarto may promote the description on a standalone image to a figure caption;
-- setting the attribute here keeps the same description available to assistive
-- technology without requiring authors to duplicate it as fig-alt metadata.

function Image(image)
  if image.attributes.alt == nil then
    image.attributes.alt = pandoc.utils.stringify(image.caption)
  end
  return image
end
