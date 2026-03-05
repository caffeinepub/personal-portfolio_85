import Text "mo:core/Text";
import Array "mo:core/Array";
import Iter "mo:core/Iter";

import Order "mo:core/Order";


actor {
  type Profile = {
    name : Text;
    title : Text;
    bio : Text;
    workEmail : Text;
    skills : [Text];
  };

  module Profile {
    public func compare(profile1 : Profile, profile2 : Profile) : Order.Order {
      Text.compare(profile1.name, profile2.name);
    };
  };

  type Project = {
    title : Text;
    description : Text;
    tags : [Text];
    url : Null;
  };

  module Project {
    public func compareByTitle(p1 : Project, p2 : Project) : Order.Order {
      Text.compare(p1.title, p2.title);
    };
  };

  let profile : Profile = {
    name = "FAISAL SAIFI";
    title = "Fashion Illustrator & Artist";
    bio = "A passionate artist specialising in fashion illustration, fine line sketching, and embroidery. My work blends intricate detail with expressive form — from haute couture illustrations to hand-crafted textile art.";
    workEmail = "6398071796F@gmail.com";
    skills = ["Fashion Illustration", "Sketching", "Drawing", "Painting", "Embroidery"];
  };

  let projects = [
    {
      title = "Couture Illustration";
      description = "A detailed fashion illustration featuring an elaborate gown with intricate scroll work, braided elements, and fine line embellishments — showcasing mastery in pen and ink.";
      tags = ["Fashion Illustration", "Pen & Ink", "Couture"];
      url = null;
    },
    {
      title = "Embroidery & Textile Art";
      description = "Hand-crafted embroidery pieces that bring illustrated designs to life on fabric using thread, beads, and mixed textile techniques.";
      tags = ["Embroidery", "Textile", "Handcraft"];
      url = null;
    },
    {
      title = "Painting Series";
      description = "A collection of original paintings exploring form, colour, and movement in fashion and figurative art.";
      tags = ["Painting", "Figurative", "Colour"];
      url = null;
    },
    {
      title = "Sketch Studies";
      description = "Gesture and observational sketches capturing the human form and garment drape with expressive, fluid line work.";
      tags = ["Sketching", "Drawing", "Study"];
      url = null;
    },
  ];

  public query ({ caller }) func getProfile() : async Profile {
    profile;
  };

  public query ({ caller }) func getAllProjects() : async [Project] {
    projects;
  };

  public query ({ caller }) func searchProjectsByTag(term : Text) : async [Project] {
    projects.filter(
      func(project) {
        project.tags.any(
          func(tag) {
            tag.contains(#text term);
          }
        );
      }
    );
  };

  public query ({ caller }) func searchProjectsByTitle(term : Text) : async [Project] {
    projects.filter(
      func(project) {
        project.title.contains(#text term);
      }
    );
  };
};
